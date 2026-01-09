import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  // AI query dashboard logic
  return NextResponse.json({ response: '' });
}
