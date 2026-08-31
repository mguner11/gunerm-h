import { NextResponse } from 'next/server';
export function middleware(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('admin_token')?.value;
  if (pathname === '/admin/login') { if (token) { return NextResponse.redirect(new URL('/admin/projeler', request.url)); } return NextResponse.next(); }
  const isProtectedRoute = pathname.startsWith('/admin') || pathname.startsWith('/api/admin');
  if (isProtectedRoute) { if (!token) { if (pathname.startsWith('/api/')) { return NextResponse.json({ message: 'Yetkisiz erişim.' }, { status: 401 }); } return NextResponse.redirect(new URL('/admin/login', request.url)); } }
  return NextResponse.next();
}
export const config = { matcher: ['/admin/:path*', '/api/admin/:path*'] };