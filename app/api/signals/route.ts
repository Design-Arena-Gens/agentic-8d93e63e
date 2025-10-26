import { NextRequest, NextResponse } from 'next/server';
import { tradingEngine } from '@/lib/trading-engine';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const asset = searchParams.get('asset');
    const timeframe = parseInt(searchParams.get('timeframe') || '60');
    
    if (asset) {
      const signal = tradingEngine.generateSignal(asset, timeframe);
      return NextResponse.json({ signal });
    }
    
    const signals = tradingEngine.getSignals();
    return NextResponse.json({ signals });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate signal' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { asset, timeframe } = body;
    
    if (!asset || !timeframe) {
      return NextResponse.json({ error: 'Asset and timeframe required' }, { status: 400 });
    }
    
    const signal = tradingEngine.generateSignal(asset, timeframe);
    return NextResponse.json({ signal });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate signal' }, { status: 500 });
  }
}
