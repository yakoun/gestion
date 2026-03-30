const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const admin = await prisma.user.upsert({
    where: { email: 'admin@gestion.com' },
    update: {},
    create: {
      email: 'admin@gestion.com',
      name: 'Administrateur',
      password: 'password123', // In a real app, hash this!
      role: 'ADMIN',
    },
  });

  console.log('Seed done:', admin);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
