import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { items, paymentMethod } = await request.json();
    
    // items: [{ productId, quantity, price }]
    const total = items.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0);

    // Find a valid admin/seller user to link the sale
    const defaultUser = await prisma.user.findFirst();
    if (!defaultUser) throw new Error('No user found in database');

    // Using transaction to ensure atomic update
    const sale = await prisma.$transaction(async (tx: any) => {
      // 1. Create Sale record
      const newSale = await tx.sale.create({
        data: {
          total,
          paymentMethod: paymentMethod || 'CASH',
          sellerId: defaultUser.id,
          saleDetails: {
            create: items.map((item: any) => ({
              productId: item.productId,
              quantity: item.quantity,
              unitPrice: item.price,
              totalPrice: item.price * item.quantity,
            }))
          }
        }
      });

      // 2. Update Product stocks (Business Logic - Step 7)
      for (const item of items) {
        await tx.product.update({
          where: { id: item.productId },
          data: {
            stock: {
              decrement: item.quantity
            }
          }
        });
      }

      return newSale;
    });

    return NextResponse.json(sale);
  } catch (error) {
    console.error('Error recording sale:', error);
    return NextResponse.json({ error: 'Failed to complete sale' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const sales = await prisma.sale.findMany({
      include: {
        seller: { select: { name: true } },
        saleDetails: {
          include: { product: { select: { name: true } } }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(sales);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch sales' }, { status: 500 });
  }
}
