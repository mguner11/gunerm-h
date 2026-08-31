import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import jwt from 'jsonwebtoken';
const JWT_SECRET = process.env.JWT_SECRET || 'secret';
export async function POST(request) {
  try {
    const { email, password } = await request.json();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) { return NextResponse.json({ message: 'Hata' }, { status: 401 }); }
    const token = jwt.sign({ userId: data.user.id }, JWT_SECRET, { expiresIn: '7d' });
    const response = NextResponse.json({ message: 'Başarılı' });
    response.cookies.set({ name: 'admin_token', value: token, httpOnly: true, path: '/' });
    return response;
  } catch { return NextResponse.json({ message: 'Hata' }, { status: 500 }); }
}