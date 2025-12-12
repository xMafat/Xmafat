import { config } from 'dotenv';
import { resolve } from 'path';
import { PrismaClient } from '.prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcryptjs';

// Load .env.local explicitly
config({ path: resolve(__dirname, '../.env.local') });
// Also try .env as fallback
config({ path: resolve(__dirname, '../.env') });

// Verify DATABASE_URL is loaded
if (!process.env.DATABASE_URL) {
  console.error('❌ DATABASE_URL is not set in environment variables');
  console.error('   Checked: .env.local and .env');
  process.exit(1);
}

// Ensure DATABASE_URL is a string and remove quotes if present
let dbUrl = String(process.env.DATABASE_URL).trim();
if (dbUrl.startsWith('"') && dbUrl.endsWith('"')) {
  dbUrl = dbUrl.slice(1, -1);
}
console.log('✅ DATABASE_URL loaded:', dbUrl.replace(/:[^:@]+@/, ':****@'));

// Create Prisma client with adapter (same as lib/prisma.ts)
const adapter = new PrismaPg({ connectionString: dbUrl });
const prisma = new PrismaClient({
  adapter,
});

async function debugAndFixAdmin() {
  const email = 'imcadq@gmail.com';
  const password = 'test100';
  const name = 'Admin User';

  console.log('🔍 Checking database connection...');
  
  try {
    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      console.log('✅ User exists:', {
        id: existingUser.id,
        email: existingUser.email,
        role: existingUser.role,
        hasPassword: !!existingUser.password,
        name: existingUser.name,
      });

      // Test password
      if (existingUser.password) {
        const isValid = await bcrypt.compare(password, existingUser.password);
        console.log(`🔐 Password test: ${isValid ? '✅ VALID' : '❌ INVALID'}`);
        
        if (!isValid) {
          console.log('🔄 Updating password...');
          const hashedPassword = await bcrypt.hash(password, 10);
          await prisma.user.update({
            where: { email },
            data: {
              password: hashedPassword,
              role: 'ADMIN', // Ensure role is ADMIN
            },
          });
          console.log('✅ Password updated successfully!');
        }
      } else {
        console.log('⚠️  User has no password, setting one...');
        const hashedPassword = await bcrypt.hash(password, 10);
        await prisma.user.update({
          where: { email },
          data: {
            password: hashedPassword,
            role: 'ADMIN',
          },
        });
        console.log('✅ Password set successfully!');
      }

      // Ensure role is ADMIN
      if (existingUser.role !== 'ADMIN') {
        console.log('🔄 Updating role to ADMIN...');
        await prisma.user.update({
          where: { email },
          data: { role: 'ADMIN' },
        });
        console.log('✅ Role updated to ADMIN!');
      }
    } else {
      console.log('❌ User does not exist, creating...');
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await prisma.user.create({
        data: {
          email,
          name,
          password: hashedPassword,
          role: 'ADMIN',
        },
      });
      console.log('✅ Admin user created:', {
        id: user.id,
        email: user.email,
        role: user.role,
      });
    }

    // Verify final state
    const finalUser = await prisma.user.findUnique({
      where: { email },
    });

    console.log('\n📋 Final User State:');
    console.log({
      email: finalUser?.email,
      role: finalUser?.role,
      hasPassword: !!finalUser?.password,
      name: finalUser?.name,
    });

    // Test password one more time
    if (finalUser?.password) {
      const isValid = await bcrypt.compare(password, finalUser.password);
      console.log(`\n🔐 Final Password Test: ${isValid ? '✅ VALID' : '❌ INVALID'}`);
    }

    console.log('\n✅ Setup complete!');
    console.log(`\n📝 Login Credentials:`);
    console.log(`   Email: ${email}`);
    console.log(`   Password: ${password}`);
    console.log(`\n🌐 Login at: http://localhost:3000/login`);

  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

debugAndFixAdmin();
