import { NextResponse } from 'next/server';

export async function PUT(request: Request) {
  const body = await request.json();
  // Update report logic
  return NextResponse.json({ success: true });
}
