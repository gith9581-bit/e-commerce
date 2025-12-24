import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Order from '@/models/Order';

// Mahalliy in-memory orders storage
const localOrders: any[] = [];

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    // Avval in-memory'dan qidiring
    const localOrder = localOrders.find(o => o._id === id);
    if (localOrder) {
      return NextResponse.json(localOrder, { status: 200 });
    }
    
    try {
      await connectDB();
      const order = await Order.findById(id);
      if (!order) {
        return NextResponse.json(
          { error: 'Buyurtma topilmadi' },
          { status: 404 }
        );
      }
      return NextResponse.json(order, { status: 200 });
    } catch (dbError) {
      return NextResponse.json(
        { error: 'Buyurtma topilmadi' },
        { status: 404 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Buyurtmani olishda xato' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    // In-memory'da update qilish
    const localIndex = localOrders.findIndex(o => o._id === id);
    if (localIndex !== -1) {
      localOrders[localIndex] = { ...localOrders[localIndex], ...body };
      return NextResponse.json(localOrders[localIndex], { status: 200 });
    }
    
    try {
      await connectDB();
      const order = await Order.findByIdAndUpdate(id, body, {
        new: true,
      });
      if (!order) {
        return NextResponse.json(
          { error: 'Buyurtma topilmadi' },
          { status: 404 }
        );
      }
      return NextResponse.json(order, { status: 200 });
    } catch (dbError) {
      return NextResponse.json(
        { error: 'Buyurtma topilmadi' },
        { status: 404 }
      );
    }
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Buyurtmani tahrirlashda xato' },
      { status: 400 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    // In-memory'dan o'chirish
    const localIndex = localOrders.findIndex(o => o._id === id);
    if (localIndex !== -1) {
      localOrders.splice(localIndex, 1);
      return NextResponse.json(
        { message: 'Buyurtma o\'chirildi' },
        { status: 200 }
      );
    }
    
    try {
      await connectDB();
      const order = await Order.findByIdAndDelete(id);
      if (!order) {
        return NextResponse.json(
          { error: 'Buyurtma topilmadi' },
          { status: 404 }
        );
      }
      return NextResponse.json(
        { message: 'Buyurtma o\'chirildi' },
        { status: 200 }
      );
    } catch (dbError) {
      return NextResponse.json(
        { error: 'Buyurtma topilmadi' },
        { status: 404 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Buyurtmani o\'chirishda xato' },
      { status: 500 }
    );
  }
}
