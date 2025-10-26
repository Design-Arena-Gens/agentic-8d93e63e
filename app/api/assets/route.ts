import { NextResponse } from 'next/server';
import { tradingEngine } from '@/lib/trading-engine';

export async function GET() {
  try {
    const assets = tradingEngine.getAssets();
    return NextResponse.json({ assets, count: assets.length });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch assets' }, { status: 500 });
  }
}
