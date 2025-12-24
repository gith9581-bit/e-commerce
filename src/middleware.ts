import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Admin panel va API uchun token tekshiring
  if (pathname.startsWith('/admin') && !pathname.includes('/admin/login')) {
    const token = request.cookies.get('adminToken');

    if (!token) {
      // Token yo'q bo'lsa login sahifasiga yo'naltiring
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
