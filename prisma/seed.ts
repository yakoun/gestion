import prisma from '../src/lib/prisma';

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

  console.log({ admin });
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
