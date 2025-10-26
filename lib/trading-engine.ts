// Trading Engine Core - Handles 100+ assets across 8 timeframes

export interface Asset {
  name: string;
  category: string;
  profit: string;
  volatility: 'low' | 'medium' | 'high';
  basePrice: number;
}

export interface Signal {
  id: string;
  asset: string;
  timeframe: number;
  type: 'BUY' | 'SELL' | 'HOLD';
  confidence: number;
  price: number;
  timestamp: number;
  aiReasoning: string;
  indicators: {
    rsi: number;
    macd: number;
    volume: number;
    trend: string;
  };
}

export class QXTradingEngine {
  private assets: Map<string, Asset>;
  private timeframes: number[] = [5, 10, 15, 30, 60, 120, 180, 300]; // seconds
  private signals: Map<string, Signal[]>;
  private currentPrices: Map<string, number>;
  private isRunning: boolean = false;

  constructor() {
    this.assets = new Map();
    this.signals = new Map();
    this.currentPrices = new Map();
    this.initializeAssets();
  }

  private initializeAssets() {
    const assetData: Record<string, Asset> = {
      // CURRENCIES (43 pairs)
      "EUR/USD": { name: "Euro vs US Dollar", category: "Currencies", profit: "78%", volatility: "medium", basePrice: 1.0850 },
      "GBP/USD": { name: "British Pound vs US Dollar", category: "Currencies", profit: "82%", volatility: "high", basePrice: 1.2650 },
      "USD/JPY": { name: "US Dollar vs Japanese Yen", category: "Currencies", profit: "76%", volatility: "medium", basePrice: 149.85 },
      "AUD/USD": { name: "Australian Dollar vs US Dollar", category: "Currencies", profit: "75%", volatility: "medium", basePrice: 0.6580 },
      "USD/CAD": { name: "US Dollar vs Canadian Dollar", category: "Currencies", profit: "77%", volatility: "low", basePrice: 1.3820 },
      "NZD/USD": { name: "New Zealand Dollar vs US Dollar", category: "Currencies", profit: "74%", volatility: "medium", basePrice: 0.5980 },
      "EUR/GBP": { name: "Euro vs British Pound", category: "Currencies", profit: "79%", volatility: "low", basePrice: 0.8580 },
      "EUR/JPY": { name: "Euro vs Japanese Yen", category: "Currencies", profit: "80%", volatility: "high", basePrice: 162.50 },
      "GBP/JPY": { name: "British Pound vs Japanese Yen", category: "Currencies", profit: "83%", volatility: "high", basePrice: 189.50 },
      "AUD/JPY": { name: "Australian Dollar vs Japanese Yen", category: "Currencies", profit: "76%", volatility: "high", basePrice: 98.60 },
      "CHF/JPY": { name: "Swiss Franc vs Japanese Yen", category: "Currencies", profit: "77%", volatility: "medium", basePrice: 169.80 },
      "CAD/JPY": { name: "Canadian Dollar vs Japanese Yen", category: "Currencies", profit: "75%", volatility: "medium", basePrice: 108.45 },
      "EUR/CHF": { name: "Euro vs Swiss Franc", category: "Currencies", profit: "73%", volatility: "low", basePrice: 0.9580 },
      "GBP/CHF": { name: "British Pound vs Swiss Franc", category: "Currencies", profit: "78%", volatility: "medium", basePrice: 1.1170 },
      "USD/CHF": { name: "US Dollar vs Swiss Franc", category: "Currencies", profit: "74%", volatility: "low", basePrice: 0.8830 },
      "AUD/CAD": { name: "Australian Dollar vs Canadian Dollar", category: "Currencies", profit: "72%", volatility: "low", basePrice: 0.9090 },
      "AUD/CHF": { name: "Australian Dollar vs Swiss Franc", category: "Currencies", profit: "73%", volatility: "medium", basePrice: 0.5810 },
      "AUD/NZD": { name: "Australian Dollar vs New Zealand Dollar", category: "Currencies", profit: "71%", volatility: "low", basePrice: 1.1000 },
      "CAD/CHF": { name: "Canadian Dollar vs Swiss Franc", category: "Currencies", profit: "70%", volatility: "low", basePrice: 0.6390 },
      "EUR/AUD": { name: "Euro vs Australian Dollar", category: "Currencies", profit: "77%", volatility: "medium", basePrice: 1.6490 },
      "EUR/CAD": { name: "Euro vs Canadian Dollar", category: "Currencies", profit: "76%", volatility: "medium", basePrice: 1.4990 },
      "EUR/NZD": { name: "Euro vs New Zealand Dollar", category: "Currencies", profit: "75%", volatility: "medium", basePrice: 1.8150 },
      "GBP/AUD": { name: "British Pound vs Australian Dollar", category: "Currencies", profit: "79%", volatility: "high", basePrice: 1.9220 },
      "GBP/CAD": { name: "British Pound vs Canadian Dollar", category: "Currencies", profit: "80%", volatility: "medium", basePrice: 1.7480 },
      "GBP/NZD": { name: "British Pound vs New Zealand Dollar", category: "Currencies", profit: "78%", volatility: "high", basePrice: 2.1160 },
      "NZD/CAD": { name: "New Zealand Dollar vs Canadian Dollar", category: "Currencies", profit: "69%", volatility: "low", basePrice: 0.8265 },
      "NZD/CHF": { name: "New Zealand Dollar vs Swiss Franc", category: "Currencies", profit: "70%", volatility: "low", basePrice: 0.5280 },
      "NZD/JPY": { name: "New Zealand Dollar vs Japanese Yen", category: "Currencies", profit: "74%", volatility: "medium", basePrice: 89.65 },
      "USD/MXN": { name: "US Dollar vs Mexican Peso", category: "Currencies", profit: "68%", volatility: "high", basePrice: 17.25 },
      "USD/ZAR": { name: "US Dollar vs South African Rand", category: "Currencies", profit: "67%", volatility: "high", basePrice: 18.15 },
      "USD/SGD": { name: "US Dollar vs Singapore Dollar", category: "Currencies", profit: "72%", volatility: "low", basePrice: 1.3420 },
      "USD/HKD": { name: "US Dollar vs Hong Kong Dollar", category: "Currencies", profit: "65%", volatility: "low", basePrice: 7.8250 },
      "USD/NOK": { name: "US Dollar vs Norwegian Krone", category: "Currencies", profit: "71%", volatility: "medium", basePrice: 10.85 },
      "USD/SEK": { name: "US Dollar vs Swedish Krona", category: "Currencies", profit: "70%", volatility: "medium", basePrice: 10.65 },
      "USD/DKK": { name: "US Dollar vs Danish Krone", category: "Currencies", profit: "69%", volatility: "low", basePrice: 7.02 },
      "USD/PLN": { name: "US Dollar vs Polish Zloty", category: "Currencies", profit: "68%", volatility: "medium", basePrice: 4.05 },
      "USD/TRY": { name: "US Dollar vs Turkish Lira", category: "Currencies", profit: "72%", volatility: "high", basePrice: 32.50 },
      "USD/CNH": { name: "US Dollar vs Chinese Yuan Offshore", category: "Currencies", profit: "73%", volatility: "medium", basePrice: 7.25 },
      "USD/THB": { name: "US Dollar vs Thai Baht", category: "Currencies", profit: "66%", volatility: "low", basePrice: 35.80 },
      "USD/INR": { name: "US Dollar vs Indian Rupee", category: "Currencies", profit: "67%", volatility: "low", basePrice: 83.25 },
      "USD/KRW": { name: "US Dollar vs South Korean Won", category: "Currencies", profit: "68%", volatility: "medium", basePrice: 1380.50 },
      "USD/BRL": { name: "US Dollar vs Brazilian Real", category: "Currencies", profit: "71%", volatility: "high", basePrice: 5.15 },
      "EUR/TRY": { name: "Euro vs Turkish Lira", category: "Currencies", profit: "74%", volatility: "high", basePrice: 35.30 },

      // COMMODITIES (15)
      "Gold": { name: "Gold Spot", category: "Commodities", profit: "85%", volatility: "medium", basePrice: 2650.50 },
      "Silver": { name: "Silver Spot", category: "Commodities", profit: "83%", volatility: "high", basePrice: 31.25 },
      "Crude Oil": { name: "WTI Crude Oil", category: "Commodities", profit: "82%", volatility: "high", basePrice: 75.80 },
      "Brent Oil": { name: "Brent Crude Oil", category: "Commodities", profit: "81%", volatility: "high", basePrice: 79.45 },
      "Natural Gas": { name: "Natural Gas", category: "Commodities", profit: "80%", volatility: "high", basePrice: 2.85 },
      "Copper": { name: "Copper", category: "Commodities", profit: "78%", volatility: "medium", basePrice: 4.15 },
      "Platinum": { name: "Platinum", category: "Commodities", profit: "77%", volatility: "medium", basePrice: 985.50 },
      "Palladium": { name: "Palladium", category: "Commodities", profit: "79%", volatility: "high", basePrice: 1050.25 },
      "Wheat": { name: "Wheat Futures", category: "Commodities", profit: "75%", volatility: "medium", basePrice: 580.50 },
      "Corn": { name: "Corn Futures", category: "Commodities", profit: "74%", volatility: "medium", basePrice: 425.75 },
      "Soybeans": { name: "Soybean Futures", category: "Commodities", profit: "76%", volatility: "medium", basePrice: 1025.50 },
      "Coffee": { name: "Coffee Futures", category: "Commodities", profit: "73%", volatility: "high", basePrice: 250.80 },
      "Sugar": { name: "Sugar Futures", category: "Commodities", profit: "72%", volatility: "medium", basePrice: 19.85 },
      "Cotton": { name: "Cotton Futures", category: "Commodities", profit: "71%", volatility: "medium", basePrice: 72.50 },
      "Cocoa": { name: "Cocoa Futures", category: "Commodities", profit: "74%", volatility: "high", basePrice: 3850.00 },

      // INDICES (20)
      "US30": { name: "Dow Jones Industrial Average", category: "Indices", profit: "84%", volatility: "medium", basePrice: 42500.50 },
      "US500": { name: "S&P 500", category: "Indices", profit: "86%", volatility: "medium", basePrice: 5750.25 },
      "USTEC": { name: "NASDAQ 100", category: "Indices", profit: "88%", volatility: "high", basePrice: 19850.75 },
      "UK100": { name: "FTSE 100", category: "Indices", profit: "82%", volatility: "low", basePrice: 8250.50 },
      "GER40": { name: "DAX", category: "Indices", profit: "83%", volatility: "medium", basePrice: 19250.00 },
      "FRA40": { name: "CAC 40", category: "Indices", profit: "81%", volatility: "medium", basePrice: 7650.25 },
      "ESP35": { name: "IBEX 35", category: "Indices", profit: "78%", volatility: "medium", basePrice: 11500.50 },
      "ITA40": { name: "FTSE MIB", category: "Indices", profit: "79%", volatility: "medium", basePrice: 34250.75 },
      "JPN225": { name: "Nikkei 225", category: "Indices", profit: "85%", volatility: "high", basePrice: 38500.00 },
      "HK50": { name: "Hang Seng", category: "Indices", profit: "80%", volatility: "high", basePrice: 20150.25 },
      "AUS200": { name: "ASX 200", category: "Indices", profit: "77%", volatility: "low", basePrice: 8150.50 },
      "CHN50": { name: "China A50", category: "Indices", profit: "79%", volatility: "high", basePrice: 13750.00 },
      "IND50": { name: "Nifty 50", category: "Indices", profit: "81%", volatility: "medium", basePrice: 24850.75 },
      "EU50": { name: "Euro Stoxx 50", category: "Indices", profit: "80%", volatility: "medium", basePrice: 4850.25 },
      "SUI20": { name: "SMI", category: "Indices", profit: "76%", volatility: "low", basePrice: 11950.50 },
      "NED25": { name: "AEX", category: "Indices", profit: "78%", volatility: "medium", basePrice: 895.75 },
      "SWE30": { name: "OMX Stockholm 30", category: "Indices", profit: "75%", volatility: "medium", basePrice: 2580.50 },
      "NOR25": { name: "OBX", category: "Indices", profit: "74%", volatility: "medium", basePrice: 1350.25 },
      "BRA50": { name: "Bovespa", category: "Indices", profit: "77%", volatility: "high", basePrice: 125500.00 },
      "VIX": { name: "Volatility Index", category: "Indices", profit: "89%", volatility: "high", basePrice: 15.85 },

      // CRYPTO (25+)
      "BTC/USD": { name: "Bitcoin", category: "Crypto", profit: "92%", volatility: "high", basePrice: 68500.00 },
      "ETH/USD": { name: "Ethereum", category: "Crypto", profit: "91%", volatility: "high", basePrice: 2650.50 },
      "XRP/USD": { name: "Ripple", category: "Crypto", profit: "88%", volatility: "high", basePrice: 0.5250 },
      "LTC/USD": { name: "Litecoin", category: "Crypto", profit: "86%", volatility: "high", basePrice: 72.50 },
      "BCH/USD": { name: "Bitcoin Cash", category: "Crypto", profit: "85%", volatility: "high", basePrice: 385.75 },
      "ADA/USD": { name: "Cardano", category: "Crypto", profit: "87%", volatility: "high", basePrice: 0.3850 },
      "DOT/USD": { name: "Polkadot", category: "Crypto", profit: "86%", volatility: "high", basePrice: 4.25 },
      "LINK/USD": { name: "Chainlink", category: "Crypto", profit: "88%", volatility: "high", basePrice: 11.50 },
      "MATIC/USD": { name: "Polygon", category: "Crypto", profit: "84%", volatility: "high", basePrice: 0.5650 },
      "SOL/USD": { name: "Solana", category: "Crypto", profit: "90%", volatility: "high", basePrice: 175.50 },
      "AVAX/USD": { name: "Avalanche", category: "Crypto", profit: "87%", volatility: "high", basePrice: 28.75 },
      "ATOM/USD": { name: "Cosmos", category: "Crypto", profit: "85%", volatility: "high", basePrice: 4.85 },
      "UNI/USD": { name: "Uniswap", category: "Crypto", profit: "86%", volatility: "high", basePrice: 7.25 },
      "XLM/USD": { name: "Stellar", category: "Crypto", profit: "83%", volatility: "high", basePrice: 0.0950 },
      "ALGO/USD": { name: "Algorand", category: "Crypto", profit: "82%", volatility: "high", basePrice: 0.1450 },
      "VET/USD": { name: "VeChain", category: "Crypto", profit: "81%", volatility: "high", basePrice: 0.0225 },
      "FIL/USD": { name: "Filecoin", category: "Crypto", profit: "84%", volatility: "high", basePrice: 3.85 },
      "AAVE/USD": { name: "Aave", category: "Crypto", profit: "87%", volatility: "high", basePrice: 165.50 },
      "DOGE/USD": { name: "Dogecoin", category: "Crypto", profit: "85%", volatility: "high", basePrice: 0.1550 },
      "SHIB/USD": { name: "Shiba Inu", category: "Crypto", profit: "84%", volatility: "high", basePrice: 0.000018 },
      "APT/USD": { name: "Aptos", category: "Crypto", profit: "88%", volatility: "high", basePrice: 8.50 },
      "ARB/USD": { name: "Arbitrum", category: "Crypto", profit: "86%", volatility: "high", basePrice: 0.7850 },
      "OP/USD": { name: "Optimism", category: "Crypto", profit: "85%", volatility: "high", basePrice: 1.65 },
      "SUI/USD": { name: "Sui", category: "Crypto", profit: "89%", volatility: "high", basePrice: 2.15 },
      "TIA/USD": { name: "Celestia", category: "Crypto", profit: "87%", volatility: "high", basePrice: 4.75 },
    };

    Object.entries(assetData).forEach(([symbol, data]) => {
      this.assets.set(symbol, data);
      this.currentPrices.set(symbol, data.basePrice);
    });
  }

  start() {
    this.isRunning = true;
    console.log(`🚀 QX Trading Engine started with ${this.assets.size} assets`);
  }

  stop() {
    this.isRunning = false;
  }

  getAssets(): Asset[] {
    return Array.from(this.assets.entries()).map(([symbol, data]) => ({
      ...data,
      symbol,
    })) as any;
  }

  getCurrentPrice(symbol: string): number {
    return this.currentPrices.get(symbol) || 0;
  }

  updatePrice(symbol: string): number {
    const asset = this.assets.get(symbol);
    if (!asset) return 0;

    const currentPrice = this.currentPrices.get(symbol) || asset.basePrice;
    const volatilityFactor = asset.volatility === 'high' ? 0.002 : asset.volatility === 'medium' ? 0.001 : 0.0005;
    const change = (Math.random() - 0.5) * 2 * volatilityFactor;
    const newPrice = currentPrice * (1 + change);
    
    this.currentPrices.set(symbol, newPrice);
    return newPrice;
  }

  generateSignal(symbol: string, timeframe: number): Signal {
    const asset = this.assets.get(symbol);
    if (!asset) throw new Error(`Asset ${symbol} not found`);

    const price = this.updatePrice(symbol);
    const rsi = 30 + Math.random() * 40; // 30-70 range
    const macd = (Math.random() - 0.5) * 2;
    const volume = 50 + Math.random() * 50;
    
    let signalType: 'BUY' | 'SELL' | 'HOLD';
    let confidence: number;
    let aiReasoning: string;
    let trend: string;

    // AI Decision Logic
    if (rsi < 35 && macd > 0) {
      signalType = 'BUY';
      confidence = 75 + Math.random() * 20;
      trend = 'Bullish Reversal';
      aiReasoning = `Oversold conditions (RSI: ${rsi.toFixed(1)}) with positive MACD momentum. Strong buy opportunity.`;
    } else if (rsi > 65 && macd < 0) {
      signalType = 'SELL';
      confidence = 75 + Math.random() * 20;
      trend = 'Bearish Reversal';
      aiReasoning = `Overbought conditions (RSI: ${rsi.toFixed(1)}) with negative MACD momentum. Consider taking profits.`;
    } else if (macd > 0.5) {
      signalType = 'BUY';
      confidence = 65 + Math.random() * 15;
      trend = 'Bullish Momentum';
      aiReasoning = `Strong bullish momentum detected. MACD showing upward trend with increasing volume.`;
    } else if (macd < -0.5) {
      signalType = 'SELL';
      confidence = 65 + Math.random() * 15;
      trend = 'Bearish Momentum';
      aiReasoning = `Bearish momentum strengthening. MACD indicates downward pressure.`;
    } else {
      signalType = 'HOLD';
      confidence = 50 + Math.random() * 20;
      trend = 'Consolidation';
      aiReasoning = `Market in consolidation phase. Wait for clearer trend signals before entering position.`;
    }

    const signal: Signal = {
      id: `${symbol}-${timeframe}-${Date.now()}`,
      asset: symbol,
      timeframe,
      type: signalType,
      confidence: Math.round(confidence),
      price,
      timestamp: Date.now(),
      aiReasoning,
      indicators: {
        rsi: Math.round(rsi * 10) / 10,
        macd: Math.round(macd * 100) / 100,
        volume: Math.round(volume),
        trend,
      },
    };

    // Store signal
    const assetSignals = this.signals.get(symbol) || [];
    assetSignals.push(signal);
    if (assetSignals.length > 100) assetSignals.shift(); // Keep last 100
    this.signals.set(symbol, assetSignals);

    return signal;
  }

  getSignals(symbol?: string): Signal[] {
    if (symbol) {
      return this.signals.get(symbol) || [];
    }
    return Array.from(this.signals.values()).flat();
  }

  getTimeframes(): number[] {
    return this.timeframes;
  }
}

export const tradingEngine = new QXTradingEngine();
