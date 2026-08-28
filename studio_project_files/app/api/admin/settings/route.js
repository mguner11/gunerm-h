import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
export async function GET() {
  const { data } = await supabase.from('settings').select('*').single();
  return NextResponse.json(data || {});
}
export async function PUT(request) {
  const body = await request.json();
  const { data } = await supabase.from('settings').update(body).eq('id', 1).select();
  return NextResponse.json(data);
}