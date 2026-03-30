import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    // @ts-ignore
    let config = await prisma.storeConfig.findUnique({ where: { id: 'global' } });
    if (!config) {
      // @ts-ignore
      config = await prisma.storeConfig.create({
        data: { id: 'global', shopName: 'Ma Boutique' }
      });
    }
    return NextResponse.json(config);
  } catch (error: any) {
    console.error('API SETTINGS ERROR:', error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    // @ts-ignore
    const config = await prisma.storeConfig.upsert({
      where: { id: 'global' },
      update: {
        shopName: data.shopName,
        shopAddress: data.shopAddress,
        shopPhone: data.shopPhone,
        currency: data.currency
      },
      create: {
        id: 'global',
        shopName: data.shopName,
        shopAddress: data.shopAddress,
        shopPhone: data.shopPhone,
        currency: data.currency
      }
    });
    return NextResponse.json(config);
  } catch (error: any) {
    console.error('API SETTINGS POST ERROR:', error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
