import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL não encontrado no .env');

const prisma = new PrismaClient({
  adapter: new PrismaMariaDb(url),
});

async function main() {
  await prisma.product.createMany({
    data: [
      { name: 'Caderno', price: 12.5 },
      { name: 'Caneta', price: 3.9 },
      { name: 'Mochila', price: 129.9 },
      { name: 'Mouse', price: 79.9 },
      { name: 'Teclado', price: 149.0 },
      { name: 'Monitor', price: 999.0 },
    ],
    skipDuplicates: true,
  });

  console.log('Seed OK ✅');
}

main()
  .catch((e) => {
    console.error('Seed falhou ❌', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
