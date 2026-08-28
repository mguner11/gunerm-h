import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
export async function GET() {
  const { data } = await supabase.from('services').select('*');
  return NextResponse.json(data || []);
}
export async function POST(request) {
  const body = await request.json();
  const { data } = await supabase.from('services').insert([body]).select();
  return NextResponse.json(data);
}