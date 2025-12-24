import { NextRequest, NextResponse } from 'next/server';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123'; // .env.local da o'zgarting

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json();

    if (!password) {
      return NextResponse.json(
        { error: 'Parol majburiy' },
        { status: 400 }
      );
    }

    if (password === ADMIN_PASSWORD) {
      // Token yaratamiz (simple JWT-ga o'xshash)
      const response = NextResponse.json(
        { success: true, message: 'Admin panelga kirdiniz' },
        { status: 200 }
      );
      
      // Cookie ga token qo'shamiz
      response.cookies.set('adminToken', 'authenticated', {
        httpOnly: true,
        maxAge: 3600 * 24, // 24 soat
        path: '/',
      });

      return response;
    } else {
      return NextResponse.json(
        { error: 'Parol noto\'g\'ri' },
        { status: 401 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Xato yuz berdi' },
      { status: 500 }
    );
  }
}
