const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function seed() {
  const password = await bcrypt.hash('Password1!', 10);
  await prisma.user.upsert({
    where: { email: 'admin@ieee.utoronto.ca' },
    update: {},
    create: {
      email: 'admin@ieee.utoronto.ca',
      password,
      role: 'admin',
    },
  });
}

seed()
  .finally(() => prisma.$disconnect());
