import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
export async function GET() {
  const { data } = await supabase.from('gallery').select('*');
  return NextResponse.json(data || []);
}
export async function POST(request) {
  const body = await request.json();
  const { data } = await supabase.from('gallery').insert([body]).select();
  return NextResponse.json(data);
}