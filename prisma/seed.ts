import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  // Creează categoriile și reține obiectele create
  const catLaptop = await prisma.category.create({
    data: { name: 'Laptopuri', slug: 'laptopuri' },
  });
  const catPhone = await prisma.category.create({
    data: { name: 'Telefoane', slug: 'telefoane' },
  });
  const catAcc = await prisma.category.create({
    data: { name: 'Accesorii', slug: 'accesorii' },
  });

  // Creează produsele
  await prisma.product.createMany({
    data: [
      {
        name: 'Laptop Pro 15',
        slug: 'laptop-pro-15',
        description: 'Performanță excelentă pentru lucru și gaming.',
        imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
        priceCents: 149999,
        currency: 'usd',
        categoryId: catLaptop.id,
      },
      {
        name: 'Telefon X Ultra',
        slug: 'telefon-x-ultra',
        description: 'Camera avansată și baterie de lungă durată.',
        imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9',
        priceCents: 89999,
        currency: 'usd',
        categoryId: catPhone.id,
      },
      {
        name: 'Căști Wireless',
        slug: 'casti-wireless',
        description: 'Sunet clar, bass profund, autonomie extinsă.',
        imageUrl: 'https://images.unsplash.com/photo-1518443895914-7d9780b1f0d5',
        priceCents: 12999,
        currency: 'usd',
        categoryId: catAcc.id,
      },
    ],
  });

  console.log('Seed completat.');
}

main().finally(async () => {
  await prisma.$disconnect();
});
