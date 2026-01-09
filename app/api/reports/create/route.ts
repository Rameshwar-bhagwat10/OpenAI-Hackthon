import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  // Create report logic
  return NextResponse.json({ success: true });
}
