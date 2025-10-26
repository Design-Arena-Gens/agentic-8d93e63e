# QX-Server-Engine | AI Trading Signal Platform

🚀 **Production Deployment:** https://agentic-8d93e63e.vercel.app

## Overview

QX-Server-Engine is a comprehensive AI-powered trading signal platform that generates automated trading signals for 100+ assets across multiple timeframes. The system uses advanced technical indicators and AI-driven decision-making to provide real-time buy/sell/hold signals.

## Features

### 🎯 Core Capabilities
- **100+ Trading Assets** across 4 major categories:
  - 43 Currency Pairs (Forex)
  - 15 Commodities (Gold, Silver, Oil, etc.)
  - 20 Market Indices (S&P 500, NASDAQ, etc.)
  - 25+ Cryptocurrencies (Bitcoin, Ethereum, etc.)

### ⏱️ Multi-Timeframe Analysis
- 8 different timeframes: 5s, 10s, 15s, 30s, 1m, 2m, 3m, 5m
- Real-time signal generation every 3 seconds
- Adaptive to market volatility

### 🤖 AI-Powered Signal Generation
- **Technical Indicators:**
  - RSI (Relative Strength Index)
  - MACD (Moving Average Convergence Divergence)
  - Volume Analysis
  - Trend Detection

- **Signal Types:**
  - BUY: Bullish opportunities with confidence scoring
  - SELL: Bearish warnings with risk analysis
  - HOLD: Consolidation phase recommendations

- **AI Reasoning Engine:**
  - Analyzes oversold/overbought conditions
  - Detects momentum shifts
  - Provides clear reasoning for each signal

### 📊 Dashboard Features
- Real-time signal updates
- Category filtering (All, Currencies, Commodities, Indices, Crypto)
- Timeframe selection
- Confidence scoring (0-100%)
- Detailed indicator display
- Signal history tracking
- Responsive design for all devices

## Technical Stack

- **Framework:** Next.js 14.2.5 (App Router)
- **Language:** TypeScript
- **UI Components:** React 18
- **Styling:** Tailwind CSS (custom design system)
- **Icons:** Lucide React
- **Deployment:** Vercel
- **API:** REST endpoints for signals and assets

## API Endpoints

### GET /api/assets
Returns all available trading assets (100+ items)
```json
{
  "assets": [...],
  "count": 103
}
```

### GET /api/signals
Returns generated trading signals
```json
{
  "signals": [...]
}
```

### GET /api/signals?asset=BTC/USD&timeframe=60
Generate signal for specific asset and timeframe

### POST /api/signals
Generate custom signals with request body:
```json
{
  "asset": "EUR/USD",
  "timeframe": 60
}
```

## Project Structure

```
qx-server-engine/
├── app/
│   ├── page.tsx              # Main dashboard UI
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   └── api/
│       ├── assets/
│       │   └── route.ts      # Assets API
│       └── signals/
│           └── route.ts      # Signals API
├── lib/
│   └── trading-engine.ts     # Core trading engine logic
├── package.json
├── tsconfig.json
├── next.config.js
└── vercel.json
```

## Signal Confidence Levels

- **75-95%:** Strong confidence (green indicator)
- **60-75%:** Medium confidence (yellow indicator)
- **Below 60%:** Low confidence (red indicator)

## Asset Categories Breakdown

### Currencies (43 pairs)
Major pairs: EUR/USD, GBP/USD, USD/JPY, AUD/USD, USD/CAD
Cross pairs: EUR/GBP, GBP/JPY, AUD/JPY, etc.
Emerging: USD/TRY, USD/BRL, USD/ZAR, etc.

### Commodities (15)
Precious Metals: Gold, Silver, Platinum, Palladium
Energy: Crude Oil, Brent Oil, Natural Gas
Agriculture: Wheat, Corn, Soybeans, Coffee, Sugar, Cotton, Cocoa
Metals: Copper

### Indices (20)
US: US30, US500, USTEC
Europe: UK100, GER40, FRA40, EU50
Asia: JPN225, HK50, CHN50, IND50
Others: VIX (Volatility Index)

### Crypto (25+)
Major: BTC, ETH, XRP, LTC, BCH
DeFi: UNI, AAVE, LINK
Layer 1: SOL, ADA, DOT, AVAX, ATOM
Layer 2: MATIC, ARB, OP
New: SUI, TIA, APT

## Performance Optimization

- Server-side rendering for initial load
- Client-side signal generation for real-time updates
- Efficient state management with React hooks
- Optimized bundle size (~93KB first load JS)
- CSS optimization with Tailwind
- Lazy loading for non-critical components

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## License

Proprietary - QX-Server-Engine
