import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Order from '@/models/Order';

// Mahalliy in-memory orders storage
const localOrders: any[] = [];

export async function GET(request: NextRequest) {
  try {
    try {
      await connectDB();
      const orders = await Order.find({}).sort({ createdAt: -1 });
      return NextResponse.json([...localOrders, ...orders], { status: 200 });
    } catch (dbError) {
      // MongoDB ishlamasa, mahalliy storage'dan qaytarish
      return NextResponse.json(localOrders, { status: 200 });
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Buyurtmalarni olishda xato' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const order = { ...body, _id: Date.now().toString(), createdAt: new Date() };
    
    try {
      await connectDB();
      const newOrder = new Order(body);
      const savedOrder = await newOrder.save();
      return NextResponse.json(savedOrder, { status: 201 });
    } catch (dbError: any) {
      console.log('MongoDB xatosi, in-memory storage ishlatilmoqda:', dbError.message);
      // MongoDB ishlamasa, mahalliy storage'ga saqlash
      localOrders.push(order);
      return NextResponse.json(order, { status: 201 });
    }
  } catch (error: any) {
    console.error('Orders POST xatosi:', error);
    return NextResponse.json(
      { error: error.message || 'Buyurtma yaratishda xato' },
      { status: 400 }
    );
  }
}
