import { NextResponse } from 'next/server';
import { HealthResponse } from '@/lib/contracts';

export async function GET() {
  const response: HealthResponse = {
    status: 'healthy',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  };
  return NextResponse.json(response);
}