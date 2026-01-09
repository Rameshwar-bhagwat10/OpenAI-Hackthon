import { NextResponse } from 'next/server';

export async function GET() {
  // List reports logic
  return NextResponse.json({ reports: [] });
}
