'use client';

import { useState, useEffect, useCallback } from 'react';
import { tradingEngine, Signal, Asset } from '@/lib/trading-engine';
import { Activity, TrendingUp, TrendingDown, Minus, Zap, Eye, Clock, BarChart3, Target } from 'lucide-react';

export default function Home() {
  const [signals, setSignals] = useState<Signal[]>([]);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [selectedTimeframe, setSelectedTimeframe] = useState<number>(60);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isEngineRunning, setIsEngineRunning] = useState(false);
  const [signalCount, setSignalCount] = useState({ buy: 0, sell: 0, hold: 0 });
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null);

  useEffect(() => {
    // Initialize engine
    tradingEngine.start();
    setIsEngineRunning(true);
    setAssets(tradingEngine.getAssets());

    // Generate initial signals for random assets
    const initialSignals: Signal[] = [];
    const assetList = tradingEngine.getAssets();
    for (let i = 0; i < 20; i++) {
      const randomAsset = assetList[Math.floor(Math.random() * assetList.length)] as any;
      const signal = tradingEngine.generateSignal(randomAsset.symbol, selectedTimeframe);
      initialSignals.push(signal);
    }
    setSignals(initialSignals);

    // Start signal generation loop
    const interval = setInterval(() => {
      const assetList = tradingEngine.getAssets();
      const randomAsset = assetList[Math.floor(Math.random() * assetList.length)] as any;
      const newSignal = tradingEngine.generateSignal(randomAsset.symbol, selectedTimeframe);
      
      setSignals(prev => {
        const updated = [newSignal, ...prev].slice(0, 100);
        return updated;
      });
    }, 3000); // New signal every 3 seconds

    return () => {
      clearInterval(interval);
      tradingEngine.stop();
    };
  }, [selectedTimeframe]);

  useEffect(() => {
    const counts = signals.reduce((acc, signal) => {
      acc[signal.type.toLowerCase() as keyof typeof acc]++;
      return acc;
    }, { buy: 0, sell: 0, hold: 0 });
    setSignalCount(counts);
  }, [signals]);

  const filteredSignals = signals.filter(signal => {
    if (selectedCategory === 'All') return true;
    const asset = assets.find((a: any) => a.symbol === signal.asset);
    return asset?.category === selectedCategory;
  });

  const getSignalColor = (type: string) => {
    switch (type) {
      case 'BUY': return 'text-green-400 bg-green-400/10 border-green-400/30';
      case 'SELL': return 'text-red-400 bg-red-400/10 border-red-400/30';
      default: return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30';
    }
  };

  const getSignalIcon = (type: string) => {
    switch (type) {
      case 'BUY': return <TrendingUp className="w-4 h-4" />;
      case 'SELL': return <TrendingDown className="w-4 h-4" />;
      default: return <Minus className="w-4 h-4" />;
    }
  };

  const categories = ['All', 'Currencies', 'Commodities', 'Indices', 'Crypto'];
  const timeframes = tradingEngine.getTimeframes();

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0a0e27] via-[#0f1429] to-[#1a1f3a]">
      {/* Header */}
      <header className="border-b border-gray-800/50 backdrop-blur-xl bg-gray-900/30 sticky top-0 z-50">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
                  QX-Server-Engine
                </h1>
                <p className="text-xs text-gray-400">AI Trading Signal Platform</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800/50 border border-gray-700/50">
                <div className={`w-2 h-2 rounded-full ${isEngineRunning ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`} />
                <span className="text-sm font-medium">{isEngineRunning ? 'Live' : 'Offline'}</span>
              </div>
              
              <div className="flex items-center gap-4 px-4 py-2 rounded-lg bg-gray-800/50 border border-gray-700/50">
                <div className="text-center">
                  <div className="text-xs text-gray-400">Assets</div>
                  <div className="text-lg font-bold text-green-400">{assets.length}</div>
                </div>
                <div className="w-px h-8 bg-gray-700" />
                <div className="text-center">
                  <div className="text-xs text-gray-400">Signals</div>
                  <div className="text-lg font-bold text-blue-400">{signals.length}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[1800px] mx-auto px-6 py-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-800/30 backdrop-blur-xl border border-gray-700/50 rounded-xl p-5 card-hover">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">Active Signals</span>
              <Activity className="w-5 h-5 text-blue-400" />
            </div>
            <div className="text-3xl font-bold text-white">{signals.length}</div>
            <div className="text-xs text-gray-500 mt-1">Real-time generation</div>
          </div>

          <div className="bg-green-500/10 backdrop-blur-xl border border-green-500/30 rounded-xl p-5 card-hover">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">Buy Signals</span>
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <div className="text-3xl font-bold text-green-400">{signalCount.buy}</div>
            <div className="text-xs text-green-500/70 mt-1">Bullish opportunities</div>
          </div>

          <div className="bg-red-500/10 backdrop-blur-xl border border-red-500/30 rounded-xl p-5 card-hover">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">Sell Signals</span>
              <TrendingDown className="w-5 h-5 text-red-400" />
            </div>
            <div className="text-3xl font-bold text-red-400">{signalCount.sell}</div>
            <div className="text-xs text-red-500/70 mt-1">Bearish warnings</div>
          </div>

          <div className="bg-yellow-500/10 backdrop-blur-xl border border-yellow-500/30 rounded-xl p-5 card-hover">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">Hold Signals</span>
              <Minus className="w-5 h-5 text-yellow-400" />
            </div>
            <div className="text-3xl font-bold text-yellow-400">{signalCount.hold}</div>
            <div className="text-xs text-yellow-500/70 mt-1">Wait & watch</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-gray-800/30 backdrop-blur-xl border border-gray-700/50 rounded-xl p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <label className="text-xs text-gray-400 mb-2 block">Category</label>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      selectedCategory === cat
                        ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/30'
                        : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:w-64">
              <label className="text-xs text-gray-400 mb-2 block">Timeframe</label>
              <select
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(Number(e.target.value))}
                className="w-full px-4 py-2 rounded-lg bg-gray-700/50 border border-gray-600/50 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {timeframes.map((tf) => (
                  <option key={tf} value={tf}>
                    {tf < 60 ? `${tf}s` : `${tf / 60}m`}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Signals Grid */}
        <div className="bg-gray-800/30 backdrop-blur-xl border border-gray-700/50 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-gray-700/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-purple-400" />
              <h2 className="text-lg font-semibold">Live Signals</h2>
            </div>
            <div className="text-sm text-gray-400">
              Showing {filteredSignals.length} signals
            </div>
          </div>

          <div className="overflow-x-auto">
            <div className="max-h-[600px] overflow-y-auto">
              {filteredSignals.length === 0 ? (
                <div className="p-12 text-center text-gray-500">
                  <Target className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No signals available for selected filters</p>
                </div>
              ) : (
                <table className="w-full">
                  <thead className="bg-gray-800/50 sticky top-0">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Asset</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Signal</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Price</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Confidence</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Indicators</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">AI Reasoning</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700/30">
                    {filteredSignals.map((signal, idx) => {
                      const asset = assets.find((a: any) => a.symbol === signal.asset);
                      return (
                        <tr 
                          key={signal.id} 
                          className="hover:bg-gray-700/20 transition-colors animate-slide-in"
                          style={{ animationDelay: `${idx * 0.02}s` }}
                        >
                          <td className="px-4 py-3">
                            <div>
                              <div className="font-medium text-white">{signal.asset}</div>
                              <div className="text-xs text-gray-400">{asset?.category}</div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border ${getSignalColor(signal.type)}`}>
                              {getSignalIcon(signal.type)}
                              <span className="text-xs font-semibold">{signal.type}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="text-white font-mono text-sm">
                              ${signal.price.toFixed(signal.price > 100 ? 2 : 4)}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full ${
                                    signal.confidence > 75 ? 'bg-green-500' : 
                                    signal.confidence > 60 ? 'bg-yellow-500' : 
                                    'bg-red-500'
                                  }`}
                                  style={{ width: `${signal.confidence}%` }}
                                />
                              </div>
                              <span className="text-sm text-gray-300 font-medium w-10">
                                {signal.confidence}%
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-xs space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="text-gray-400">RSI:</span>
                                <span className="text-white font-mono">{signal.indicators.rsi}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-gray-400">MACD:</span>
                                <span className="text-white font-mono">{signal.indicators.macd}</span>
                              </div>
                              <div className="text-gray-500">{signal.indicators.trend}</div>
                            </div>
                          </td>
                          <td className="px-4 py-3 max-w-md">
                            <p className="text-sm text-gray-300 line-clamp-2">{signal.aiReasoning}</p>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2 text-xs text-gray-400">
                              <Clock className="w-3 h-3" />
                              {new Date(signal.timestamp).toLocaleTimeString()}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>🤖 AI-Powered Signal Generation • 📊 100+ Assets • ⚡ Real-time Analysis</p>
        </div>
      </div>
    </main>
  );
}
