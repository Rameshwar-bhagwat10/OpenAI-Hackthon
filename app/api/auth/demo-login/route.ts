import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  // Demo login logic
  return NextResponse.json({ success: true, token: '' });
}
