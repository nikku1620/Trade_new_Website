import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Target,
  Zap,
  Shield,
  BarChart3,
  AlertTriangle,
  ChevronRight,
  Clock,
  Layers,
  Filter,
  PieChart,
  LineChart,
  Activity,
  DollarSign
} from 'lucide-react';

const TechnicalAnalysisDashboard = () => {
  const [activeTab, setActiveTab] = useState('priceAction');

  const coreConcepts = [
    {
      id: 1,
      title: "Price Action Mastery",
      description: "Understand every candle, zone, and market move from the inside out",
      items: ["Candlestick Psychology", "Demand/Supply Zones", "Market Structure", "Trend Analysis"],
      icon: <LineChart className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      title: "Trade Execution",
      description: "Transform analysis into high-probability trade setups",
      items: ["Zone Marking", "Entry Strategies", "Multi-TF Analysis", "Risk Management"],
      icon: <Target className="w-6 h-6" />,
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 3,
      title: "Market Psychology",
      description: "Read the market through trader behavior and patterns",
      items: ["Market Traps", "False Breakouts", "Sector Rotation", "Sentiment Analysis"],
      icon: <Activity className="w-6 h-6" />,
      color: "from-purple-500 to-pink-500"
    }
  ];

  const tradingSteps = [
    {
      step: 1,
      title: "Zone Identification",
      description: "Mark fresh demand/supply zones using price structure",
      tools: ["Price Action", "Wick Analysis", "Volume", "Multi-Timeframe"],
      icon: <Layers className="w-5 h-5" />
    },
    {
      step: 2,
      title: "Setup Validation",
      description: "Score trades based on confluence factors",
      tools: ["Zone Credibility", "Trend Alignment", "Market Context", "Risk/Reward"],
      icon: <Filter className="w-5 h-5" />
    },
    {
      step: 3,
      title: "Trade Execution",
      description: "Precise entry with proper risk management",
      tools: ["Limit Orders", "Stop Loss", "Position Sizing", "Trade Management"],
      icon: <Target className="w-5 h-5" />
    },
    {
      step: 4,
      title: "Trade Management",
      description: "Dynamic stop loss trailing and profit booking",
      tools: ["Trailing SL", "Partial Exits", "Time Stops", "Journaling"],
      icon: <Shield className="w-5 h-5" />
    }
  ];

  const indicators = [
    { name: "RSI", value: "62", status: "neutral", description: "Momentum indicator - not oversold/overbought" },
    { name: "MACD", value: "Bullish", status: "bullish", description: "Positive crossover observed" },
    { name: "Volume", value: "High", status: "bullish", description: "Strong volume on breakout" },
    { name: "EMA 20", value: "Support", status: "bullish", description: "Price above 20 EMA" },
    { name: "EMA 50", value: "Support", status: "bullish", description: "Price above 50 EMA" },
    { name: "ADX", value: "28", status: "neutral", description: "Trend strength moderate" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-[#144443] rounded-2xl mb-6">
            <BarChart3 className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Technical Analysis Trading System
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master price action, demand-supply zones, and transform analysis into profitable trades
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 mb-6">
            {['priceAction', 'zones', 'execution', 'psychology'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-xl font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {tab === 'priceAction' && 'Price Action'}
                {tab === 'zones' && 'Zone Analysis'}
                {tab === 'execution' && 'Trade Execution'}
                {tab === 'psychology' && 'Market Psychology'}
              </button>
            ))}
          </div>
        </div>

        {/* Core Concepts */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Zap className="w-6 h-6 mr-2 text-blue-600" />
            Core Trading Concepts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coreConcepts.map((concept) => (
              <div key={concept.id} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className={`mb-4 p-3 rounded-xl bg-gradient-to-r ${concept.color} w-fit`}>
                  <div className="text-white">{concept.icon}</div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{concept.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{concept.description}</p>
                <ul className="space-y-2">
                  {concept.items.map((item, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-center">
                      <ChevronRight className="w-4 h-4 text-blue-500 mr-2" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Trading Process */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">4-Step Trading Process</h2>
          <div className="relative">
            {/* Progress Line */}
            <div className="hidden md:block absolute left-0 right-0 top-8 h-0.5 bg-gradient-to-r from-blue-500 via-green-500 to-purple-500"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {tradingSteps.map((stepData) => (
                <div key={stepData.step} className="relative">
                  <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg h-full">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg">
                        {stepData.step}
                      </div>
                      <div className="ml-4">
                        <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                          {stepData.icon}
                        </div>
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{stepData.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{stepData.description}</p>
                    <div className="pt-4 border-t border-gray-200">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Key Tools</h4>
                      <div className="flex flex-wrap gap-2">
                        {stepData.tools.map((tool, idx) => (
                          <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Indicators Dashboard */}
        <div className="mb-12">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <PieChart className="w-5 h-5 mr-2 text-green-600" />
              Technical Indicators Dashboard
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {indicators.map((indicator, idx) => (
                <div key={idx} className="bg-gradient-to-b from-gray-50 to-white border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold text-gray-700">{indicator.name}</span>
                    <div className={`w-3 h-3 rounded-full ${
                      indicator.status === 'bullish' ? 'bg-green-500' :
                      indicator.status === 'bearish' ? 'bg-red-500' :
                      'bg-yellow-500'
                    }`}></div>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{indicator.value}</div>
                  <div className="text-xs text-gray-500">{indicator.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Risk Management */}
        <div className="bg-[#144443] rounded-2xl p-8 text-white">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 text-white">Risk Management Framework</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold mb-4 text-blue-300 flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  Position Sizing Rules
                </h4>
                <ul className="space-y-3 text-sm text-gray-300">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    Maximum 2% risk per trade
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    Stop loss based on zone boundaries
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    Adjust position size based on trade score
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    Never risk more than 10% of capital in a day
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-green-300 flex items-center">
                  <Target className="w-5 h-5 mr-2" />
                  Trade Score System
                </h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">Zone Strength</span>
                      <span className="font-medium">25 points</span>
                    </div>
                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 rounded-full w-4/5"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">Trend Alignment</span>
                      <span className="font-medium">20 points</span>
                    </div>
                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full w-3/4"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">Risk/Reward Ratio</span>
                      <span className="font-medium">30 points</span>
                    </div>
                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 rounded-full w-2/3"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicalAnalysisDashboard;