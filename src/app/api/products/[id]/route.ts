import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Product from '@/models/Product';

// Mahalliy in-memory product storage
const localProducts: any[] = [];

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    // Avval in-memory'dan qidiring
    const localProduct = localProducts.find(p => p._id === id);
    if (localProduct) {
      return NextResponse.json(localProduct, { status: 200 });
    }
    
    try {
      await connectDB();
      const product = await Product.findById(id);
      if (!product) {
        return NextResponse.json(
          { error: 'Mahsulot topilmadi' },
          { status: 404 }
        );
      }
      return NextResponse.json(product, { status: 200 });
    } catch (dbError) {
      return NextResponse.json(
        { error: 'Mahsulot topilmadi' },
        { status: 404 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Mahsulotni olishda xato' },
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
    const localIndex = localProducts.findIndex(p => p._id === id);
    if (localIndex !== -1) {
      localProducts[localIndex] = { ...localProducts[localIndex], ...body };
      return NextResponse.json(localProducts[localIndex], { status: 200 });
    }
    
    try {
      await connectDB();
      const product = await Product.findByIdAndUpdate(id, body, {
        new: true,
        runValidators: true,
      });
      if (!product) {
        return NextResponse.json(
          { error: 'Mahsulot topilmadi' },
          { status: 404 }
        );
      }
      return NextResponse.json(product, { status: 200 });
    } catch (dbError) {
      return NextResponse.json(
        { error: 'Mahsulot topilmadi' },
        { status: 404 }
      );
    }
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Mahsulotni tahrirlashda xato' },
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
    const localIndex = localProducts.findIndex(p => p._id === id);
    if (localIndex !== -1) {
      localProducts.splice(localIndex, 1);
      return NextResponse.json(
        { message: 'Mahsulot o\'chirildi' },
        { status: 200 }
      );
    }
    
    try {
      await connectDB();
      const product = await Product.findByIdAndDelete(id);
      if (!product) {
        return NextResponse.json(
          { error: 'Mahsulot topilmadi' },
          { status: 404 }
        );
      }
      return NextResponse.json(
        { message: 'Mahsulot o\'chirildi' },
        { status: 200 }
      );
    } catch (dbError) {
      return NextResponse.json(
        { error: 'Mahsulot topilmadi' },
        { status: 404 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Mahsulotni o\'chirishda xato' },
      { status: 500 }
    );
  }
}

