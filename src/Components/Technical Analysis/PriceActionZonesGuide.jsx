import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Target,
  Zap,
  BarChart3,
  AlertTriangle,
  ChevronRight,
  Clock,
  Filter,
  PieChart,
  LineChart,
  Activity,
  DollarSign,
  Layers,
  Shield,
  Eye,
  ChartBar,
  ArrowUpDown
} from 'lucide-react';

const PriceActionZonesGuide = () => {
  const [selectedZoneType, setSelectedZoneType] = useState('demand');

  const zoneTypes = [
    {
      id: 'demand',
      name: 'Demand Zones',
      description: 'Areas where buyers dominate, causing price reversals upward',
      characteristics: ['Price rejection with wicks', 'Strong bullish candles', 'Volume spike', 'Multiple touches'],
      color: 'bg-green-50 border-green-200',
      iconColor: 'text-green-600',
      examples: ['Fresh demand zone', 'Tested demand zone', 'Rally-Base-Rally']
    },
    {
      id: 'supply',
      name: 'Supply Zones',
      description: 'Areas where sellers dominate, causing price reversals downward',
      characteristics: ['Price rejection with wicks', 'Strong bearish candles', 'Volume spike', 'Multiple touches'],
      color: 'bg-red-50 border-red-200',
      iconColor: 'text-red-600',
      examples: ['Fresh supply zone', 'Tested supply zone', 'Drop-Base-Drop']
    }
  ];

  const candlestickPatterns = [
    {
      name: 'Engulfing Pattern',
      type: 'reversal',
      description: 'A candle completely engulfs the previous candle',
      bullish: true,
      bearish: true,
      strength: 'High'
    },
    {
      name: 'Doji',
      type: 'indecision',
      description: 'Open and close prices are nearly equal',
      bullish: false,
      bearish: false,
      strength: 'Medium'
    },
    {
      name: 'Hammer',
      type: 'reversal',
      description: 'Small body with long lower wick at bottom',
      bullish: true,
      bearish: false,
      strength: 'High'
    },
    {
      name: 'Shooting Star',
      type: 'reversal',
      description: 'Small body with long upper wick at top',
      bullish: false,
      bearish: true,
      strength: 'High'
    }
  ];

  const zoneStrengthFactors = [
    {
      factor: 'Freshness',
      weight: '30%',
      description: 'How recently the zone was formed',
      strong: 'Zone untouched after formation',
      weak: 'Multiple tests already occurred'
    },
    {
      factor: 'Departure Speed',
      weight: '25%',
      description: 'How fast price left the zone',
      strong: 'Fast, impulsive move away',
      weak: 'Slow, hesitant departure'
    },
    {
      factor: 'Volume',
      weight: '20%',
      description: 'Trading volume at zone formation',
      strong: 'High volume on rejection',
      weak: 'Low volume activity'
    },
    {
      factor: 'Timeframe Confluence',
      weight: '25%',
      description: 'Zone alignment across timeframes',
      strong: 'Multiple timeframe alignment',
      weak: 'Single timeframe only'
    }
  ];

  const tradeSetupSteps = [
    {
      step: 1,
      title: 'Identify Zone',
      action: 'Mark fresh demand/supply zone on chart',
      tools: ['Price Structure', 'Wick Analysis', 'Volume Profile']
    },
    {
      step: 2,
      title: 'Wait for Retest',
      action: 'Price returns to the zone for confirmation',
      tools: ['Patience', 'Price Action Reading', 'Time Analysis']
    },
    {
      step: 3,
      title: 'Look for Entry Signal',
      action: 'Bullish/bearish candle patterns at zone',
      tools: ['Candlestick Patterns', 'Momentum Shift', 'Volume Confirmation']
    },
    {
      step: 4,
      title: 'Execute Trade',
      action: 'Enter with proper risk management',
      tools: ['Limit Order', 'Stop Loss', 'Position Size']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl mb-6">
            <ChartBar className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Price Action & Demand-Supply Zones Masterclass
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master candlestick psychology, zone identification, and high-probability trade setups
          </p>
        </div>

        {/* Zone Type Selector */}
        <div className="mb-10">
          <div className="flex gap-4 mb-6">
            {zoneTypes.map((zone) => (
              <button
                key={zone.id}
                onClick={() => setSelectedZoneType(zone.id)}
                className={`flex-1 p-4 rounded-2xl border-2 transition-all ${
                  selectedZoneType === zone.id
                    ? `${zone.color} border-2 border-green-500 shadow-lg`
                    : 'bg-white border-gray-200 hover:shadow-md'
                }`}
              >
                <div className="flex items-center mb-2">
                  <div className={`p-2 rounded-lg ${zone.iconColor} bg-white`}>
                    {zone.id === 'demand' ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 ml-3">{zone.name}</h3>
                </div>
                <p className="text-gray-600 text-sm">{zone.description}</p>
              </button>
            ))}
          </div>

          {/* Zone Details */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                  <Layers className="w-5 h-5 mr-2 text-blue-600" />
                  Key Characteristics
                </h4>
                <ul className="space-y-3">
                  {zoneTypes.find(z => z.id === selectedZoneType)?.characteristics.map((char, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      {char}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                  <Eye className="w-5 h-5 mr-2 text-green-600" />
                  Zone Examples
                </h4>
                <div className="flex flex-wrap gap-2">
                  {zoneTypes.find(z => z.id === selectedZoneType)?.examples.map((example, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-lg">
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Zone Strength Analysis */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Zone Strength Analysis</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Strength Factors</h3>
              <div className="space-y-4">
                {zoneStrengthFactors.map((factor, idx) => (
                  <div key={idx} className="pb-4 border-b border-gray-100 last:border-0">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-900">{factor.factor}</span>
                      <span className="text-sm font-semibold text-blue-600">{factor.weight}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{factor.description}</p>
                    <div className="flex justify-between text-xs">
                      <div className="text-green-600">
                        <span className="font-semibold">Strong:</span> {factor.strong}
                      </div>
                      <div className="text-red-600">
                        <span className="font-semibold">Weak:</span> {factor.weak}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Candlestick Patterns</h3>
              <div className="space-y-4">
                {candlestickPatterns.map((pattern, idx) => (
                  <div key={idx} className="flex items-start p-3 bg-gray-50 rounded-lg">
                    <div className={`p-2 rounded-lg mr-3 ${
                      pattern.type === 'reversal' ? 'bg-blue-100 text-blue-600' :
                      'bg-yellow-100 text-yellow-600'
                    }`}>
                      {pattern.type === 'reversal' ? <ArrowUpDown className="w-4 h-4" /> : <Activity className="w-4 h-4" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium text-gray-900">{pattern.name}</span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          pattern.strength === 'High' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {pattern.strength}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{pattern.description}</p>
                      <div className="flex gap-3 text-xs">
                        {pattern.bullish && (
                          <span className="text-green-600 font-medium">Bullish</span>
                        )}
                        {pattern.bearish && (
                          <span className="text-red-600 font-medium">Bearish</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Trade Setup Process */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Complete Trade Setup Process</h2>
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-2xl p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {tradeSetupSteps.map((step) => (
                <div key={step.step} className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                      {step.step}
                    </div>
                    <h4 className="font-semibold text-gray-900 ml-3">{step.title}</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{step.action}</p>
                  <div className="pt-3 border-t border-gray-100">
                    <span className="text-xs font-medium text-gray-500 mb-2 block">Tools Used:</span>
                    <div className="flex flex-wrap gap-1">
                      {step.tools.map((tool, idx) => (
                        <span key={idx} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Risk Management Card */}
        <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-8 text-white">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 text-center text-white">Risk Management Rules</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
                <h4 className="font-semibold mb-3 flex items-center text-white">
                  <Target className="w-5 h-5 mr-2 text-blue-400" />
                  Stop Loss Placement
                </h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>Below/above zone boundary</li>
                  <li>Beyond recent swing high/low</li>
                  <li>Based on ATR multiple</li>
                  <li>Adjust for volatility</li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
                <h4 className="font-semibold mb-3 flex items-center text-white">
                  <Shield className="w-5 h-5 mr-2 text-green-400" />
                  Position Sizing
                </h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>2% maximum risk per trade</li>
                  <li>Scale in with confirmation</li>
                  <li>Reduce size in choppy markets</li>
                  <li>Increase size with high scores</li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
                <h4 className="font-semibold mb-3 flex items-center text-white">
                  <AlertTriangle className="w-5 h-5 mr-2 text-yellow-400" />
                  Trade Exit Rules
                </h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>Trail stop to breakeven</li>
                  <li>Partial profit at 1:1 R/R</li>
                  <li>Full exit at target zone</li>
                  <li>Time-based exits if stagnant</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceActionZonesGuide;