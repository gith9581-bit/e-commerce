import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Product from '@/models/Product';

// Mahalliy in-memory product storage
const localProducts: any[] = [];

export async function GET(request: NextRequest) {
  try {
    try {
      await connectDB();
      const products = await Product.find({});
      return NextResponse.json([...localProducts, ...products], { status: 200 });
    } catch (dbError) {
      // MongoDB ishlamasa, mahalliy storage'dan qaytarish
      return NextResponse.json(localProducts, { status: 200 });
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Mahsulotlarni olishda xato' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const product = { ...body, _id: Date.now().toString(), createdAt: new Date() };
    
    try {
      await connectDB();
      const newProduct = new Product(body);
      const savedProduct = await newProduct.save();
      return NextResponse.json(savedProduct, { status: 201 });
    } catch (dbError: any) {
      // MongoDB ishlamasa, mahalliy storage'ga saqlash
      localProducts.push(product);
      return NextResponse.json(product, { status: 201 });
    }
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Mahsulot yaratishda xato' },
      { status: 400 }
    );
  }
}
