import prisma from '@/lib/prisma';

export const getLowStockProducts = async () => {
  return await prisma.product.findMany({
    where: {
      stock: {
        lte: prisma.product.fields.minStockAlert as any // Prisma 7 might need specific typing or workaround
      }
    }
  });
};

// Simplified version for now as Prisma fields math can be tricky in some versions
export const getLowStockManual = async () => {
  const products = await prisma.product.findMany();
  return products.filter(p => p.stock <= p.minStockAlert);
};
