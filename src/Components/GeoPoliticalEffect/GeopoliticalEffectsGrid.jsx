import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Globe, 
  DollarSign, 
  Factory, 
  Users,
  Building,
  Shield,
  Zap,
  Target,
  ArrowUpDown,
  AlertTriangle,
  BarChart3
} from 'lucide-react';

const GeopoliticalEffectsGrid = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const points = [
    {
      id: 1,
      title: "Market Volatility Spikes During Conflicts",
      description: "Wars, military tensions, and border disputes create uncertainty. Investors shift funds from equities to safer assets (gold, USD, bonds), causing sharp volatility in stock markets.",
      icon: <Zap className="w-6 h-6" />,
      category: "volatility",
      impact: "high",
      color: "bg-[white]",
      iconColor: "text-red-600"
    },
    {
      id: 2,
      title: "Global Risk Sentiment Drives Index Movement",
      description: "Events like global sanctions, diplomatic breakdowns, or international alliances influence overall risk appetite. Markets fall during fear-driven events and recover when tensions ease.",
      icon: <Globe className="w-6 h-6" />,
      category: "sentiment",
      impact: "high",
      color: "bg-[white]",
      iconColor: "text-blue-600"
    },
    {
      id: 3,
      title: "Commodity Prices React Immediately",
      description: "Geopolitical tensions disrupt global supply chains for oil, gas, metals, and food. Rising crude oil prices particularly impact countries like India, increasing inflation and pressuring equity markets.",
      icon: <TrendingUp className="w-6 h-6" />,
      category: "commodities",
      impact: "medium",
      color: "bg-[white]",
      iconColor: "text-yellow-600"
    },
    {
      id: 4,
      title: "Currency Fluctuations Affect Corporate Earnings",
      description: "Geopolitical uncertainty weakens local currencies against the USD. Export-oriented companies benefit, while import-heavy sectors suffer due to higher raw material costs.",
      icon: <DollarSign className="w-6 h-6" />,
      category: "currency",
      impact: "medium",
      color: "bg-[white]",
      iconColor: "text-green-600"
    },
    {
      id: 5,
      title: "Impact on Interest Rates & Inflation",
      description: "Supply shocks caused by global conflicts raise inflation. Central banks respond with rate hikes, which reduces liquidity and leads to market corrections.",
      icon: <BarChart3 className="w-6 h-6" />,
      category: "macro",
      impact: "high",
      color: "bg-[white]",
      iconColor: "text-purple-600"
    },
    {
      id: 6,
      title: "Sector-Specific Winners and Losers",
      description: "Defense, energy, commodities, and cybersecurity stocks often outperform during geopolitical instability. Aviation, tourism, banking, and consumer sectors generally see sell-offs.",
      icon: <Factory className="w-6 h-6" />,
      category: "sectors",
      impact: "medium",
      color: "bg-[white]",
      iconColor: "text-indigo-600"
    },
    {
      id: 7,
      title: "Foreign Institutional Investor (FII) Flows Shift Rapidly",
      description: "FIIs pull out capital from emerging markets during instability and move toward safer developed markets. This withdrawal puts pressure on domestic indices like NIFTY and SENSEX.",
      icon: <Users className="w-6 h-6" />,
      category: "capital",
      impact: "high",
      color: "bg-[white]",
      iconColor: "text-pink-600"
    },
    {
      id: 8,
      title: "Policy Announcements Create Immediate Market Reactions",
      description: "Trade restrictions, sanctions, tariff changes, or international agreements can directly influence sector outlooks — especially IT, pharma, manufacturing, and export businesses.",
      icon: <Building className="w-6 h-6" />,
      category: "policy",
      impact: "medium",
      color: "bg-[white]",
      iconColor: "text-teal-600"
    },
    {
      id: 9,
      title: "Global Index Correlation Increases",
      description: "During geopolitical shocks, global markets move together. Indian markets react strongly to events in the US, Europe, and Middle East due to high interdependence.",
      icon: <ArrowUpDown className="w-6 h-6" />,
      category: "correlation",
      impact: "medium",
      color: "bg-[white]",
      iconColor: "text-cyan-600"
    },
    {
      id: 10,
      title: "Long-Term Shifts in Economic Power Influence Market Trends",
      description: "Large-scale geopolitical shifts — such as new trade blocs, political realignments, global leadership changes — shape long-term growth expectations, sector themes, and investment cycles.",
      icon: <Target className="w-6 h-6" />,
      category: "trends",
      impact: "low",
      color: "bg-[white]",
      iconColor: "text-orange-600"
    }
  ];

  const categories = [
    { id: 'all', label: 'All Effects', count: 10 },
    { id: 'volatility', label: 'Volatility', count: 1 },
    { id: 'sentiment', label: 'Market Sentiment', count: 1 },
    { id: 'commodities', label: 'Commodities', count: 1 },
    { id: 'currency', label: 'Currency', count: 1 },
    { id: 'macro', label: 'Macro Economics', count: 1 },
    { id: 'sectors', label: 'Sector Impact', count: 1 },
    { id: 'capital', label: 'Capital Flows', count: 1 },
    { id: 'policy', label: 'Policy Impact', count: 1 },
    { id: 'correlation', label: 'Market Correlation', count: 1 },
    { id: 'trends', label: 'Long-term Trends', count: 1 }
  ];

  const filteredPoints = selectedCategory === 'all' 
    ? points 
    : points.filter(point => point.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-[#144443] rounded-2xl mb-6">
            <Globe className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Geopolitical Effects on Stock Markets
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            10 key mechanisms through which global events influence financial markets
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-10">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-[#144443] text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category.label}
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                  selectedCategory === category.id
                    ? 'bg-white/30'
                    : 'bg-gray-100'
                }`}>
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredPoints.map((point) => (
            <div
              key={point.id}
              className={`${point.color} border rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl ${point.iconColor} bg-white/50`}>
                  {point.icon}
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    point.impact === 'high' 
                      ? 'bg-red-100 text-red-800'
                      : point.impact === 'medium'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {point.impact === 'high' ? 'High Impact' : point.impact === 'medium' ? 'Medium Impact' : 'Long-term'}
                  </span>
                  <span className="text-2xl font-bold text-gray-300">#{point.id}</span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {point.title}
              </h3>
              
              <p className="text-gray-600 mb-4">
                {point.description}
              </p>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Timeframe</span>
                  <span className="font-medium text-gray-700">
                    {point.impact === 'high' ? 'Immediate' : point.impact === 'medium' ? 'Short-term' : 'Long-term'}
                  </span>
                </div>
                <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                      point.impact === 'high' 
                        ? 'bg-red-500'
                        : point.impact === 'medium'
                        ? 'bg-yellow-500'
                        : 'bg-green-500'
                    }`}
                    style={{ 
                      width: point.impact === 'high' ? '90%' : point.impact === 'medium' ? '70%' : '50%' 
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-[#144443] rounded-2xl p-8 text-white">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 text-center text-white">Key Takeaways</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
                <h4 className="font-semibold mb-3 flex items-center text-white">
                  <AlertTriangle className="w-5 h-5 mr-2 text-yellow-400" />
                  Market Reaction
                </h4>
                <p className="text-gray-300 text-sm">
                  Geopolitical events cause immediate market reactions, with volatility spiking during conflicts and tensions.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
                <h4 className="font-semibold mb-3 flex items-center text-white">
                  <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
                  Sector Rotation
                </h4>
                <p className="text-gray-300 text-sm">
                  Different sectors react differently - defense and energy often outperform while consumer sectors decline.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
                <h4 className="font-semibold mb-3 flex items-center text-white">
                  <Shield className="w-5 h-5 mr-2 text-blue-400" />
                  Risk Management
                </h4>
                <p className="text-gray-300 text-sm">
                  Understanding these effects helps in better portfolio diversification and risk management during turbulent times.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeopoliticalEffectsGrid;