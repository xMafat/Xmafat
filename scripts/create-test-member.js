/**
 * Create or update a MEMBER user + approved Member record for local testing.
 *
 * Usage:
 *   DATABASE_URL="postgres://..." node scripts/create-test-member.js
 *
 * Notes:
 * - Password is hashed with bcryptjs (10 rounds), same as the app auth flow.
 * - MEMBER login requires an APPROVED Member record linked to the User.
 */
const bcrypt = require('bcryptjs');
const { PrismaClient } = require('@prisma/client');

async function main() {
  const email = 'test@gmail.com';
  const password = 'test123';
  const name = 'Test User';

  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set in the environment.');
  }

  const prisma = new PrismaClient();
  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.upsert({
      where: { email },
      update: { password: hashedPassword, role: 'MEMBER', name },
      create: { email, password: hashedPassword, role: 'MEMBER', name },
    });

    await prisma.member.upsert({
      where: { email },
      update: {
        userId: user.id,
        status: 'APPROVED',
        consentGiven: true,
        consentDate: new Date(),
      },
      create: {
        email,
        fullName: name,
        userId: user.id,
        status: 'APPROVED',
        consentGiven: true,
        consentDate: new Date(),
        selfDeclarationConfirmed: false,
      },
    });

    console.log('Created/updated MEMBER credentials:');
    console.log('  email:', email);
    console.log('  password:', password);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error('Failed to create test member:', e);
  process.exit(1);
});

