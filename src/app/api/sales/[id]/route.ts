import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const sale = await prisma.sale.findUnique({
      where: { id: params.id },
      include: {
        seller: { select: { name: true } },
        saleDetails: {
          include: { product: { select: { name: true } } }
        }
      }
    });
    
    if (!sale) return NextResponse.json({ error: 'Sale not found' }, { status: 404 });
    
    return NextResponse.json(sale);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch sale' }, { status: 500 });
  }
}
