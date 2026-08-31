import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
export async function GET() {
  const { data, error } = await supabase.from('projects').select('*');
  return NextResponse.json(data || []);
}
export async function POST(request) {
  const body = await request.json();
  const { data, error } = await supabase.from('projects').insert([body]).select();
  return NextResponse.json(data);
}