import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [daySales, totalRevenue, totalUsers, allProducts, recentSales] = await Promise.all([
      prisma.sale.count({ where: { createdAt: { gte: today } } }),
      prisma.sale.aggregate({ _sum: { total: true } }),
      prisma.user.count(),
      prisma.product.findMany(),
      prisma.sale.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: { seller: { select: { name: true } } }
      })
    ]);

    // Separate call for config
    let config: any = null;
    try {
        // @ts-ignore
        config = await prisma.storeConfig.findUnique({ where: { id: 'global' } });
    } catch (err) {
        console.error('Config fetch skipped in Dashboard');
    }

    // Categories breakdown
    const categories: Record<string, number> = {};
    allProducts.forEach(p => {
      const cat = (p as any).category || 'Général';
      categories[cat] = (categories[cat] || 0) + 1;
    });

    const lowStockCount = allProducts.filter(p => (p as any).stock <= (p as any).minStockAlert).length;
    const lowStockProducts = allProducts.filter(p => (p as any).stock <= (p as any).minStockAlert).slice(0, 5);

    return NextResponse.json({
      daySales,
      totalRevenue: totalRevenue._sum.total || 0,
      totalUsers,
      totalProducts: allProducts.length,
      lowStockCount,
      categories: Object.entries(categories).map(([name, count]) => ({ name, count })),
      recentSales,
      shopName: config?.shopName || 'Ma Boutique',
      lowStockProducts
    });
  } catch (error: any) {
    console.error('SERVER DASHBOARD ERROR:', error.message || error);
    return NextResponse.json({ error: error.message || 'Failed' }, { status: 500 });
  }
}
