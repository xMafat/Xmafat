// scripts/create-admin.ts
import { prisma } from '../lib/prisma';
import bcrypt from 'bcryptjs';

async function createAdmin() {
  const email = 'imcadq@gmail.com'; // Change this
  const password = 'test100'; // Change this
  const name = 'Admin User'; // Change this

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      email,
      name,
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  console.log('Admin user created:', user);
}

createAdmin();
