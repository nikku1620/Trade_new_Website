import React, { useState } from 'react';
import { 
  ChevronDown, 
  ChevronUp,
  Zap,
  Globe,
  TrendingUp,
  DollarSign,
  BarChart3,
  Factory,
  Users,
  Building,
  ArrowUpDown,
  Target,
  Clock,
  AlertCircle,
  TrendingDown,
  Shield
} from 'lucide-react';

const GeopoliticalEffectsAccordion = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const effects = [
    {
      id: 1,
      title: "Market Volatility Spikes",
      shortDescription: "Conflicts create uncertainty leading to sharp volatility",
      fullDescription: "Wars, military tensions, and border disputes create uncertainty. Investors shift funds from equities to safer assets (gold, USD, bonds), causing sharp volatility in stock markets.",
      icon: <Zap className="w-6 h-6" />,
      timeframe: "Immediate",
      impact: "High",
      affectedSectors: ["All equity markets", "Safe haven assets"],
      color: "border-red-300 bg-red-50",
      iconColor: "text-red-600"
    },
    {
      id: 2,
      title: "Risk Sentiment Shifts",
      shortDescription: "Global events influence overall risk appetite",
      fullDescription: "Events like global sanctions, diplomatic breakdowns, or international alliances influence overall risk appetite. Markets fall during fear-driven events and recover when tensions ease.",
      icon: <Globe className="w-6 h-6" />,
      timeframe: "Short-term",
      impact: "High",
      affectedSectors: ["Global indices", "Risk-on/off assets"],
      color: "border-blue-300 bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      id: 3,
      title: "Commodity Price Reactions",
      shortDescription: "Supply chain disruptions affect commodity prices",
      fullDescription: "Geopolitical tensions disrupt global supply chains for oil, gas, metals, and food. Rising crude oil prices particularly impact countries like India, increasing inflation and pressuring equity markets.",
      icon: <TrendingUp className="w-6 h-6" />,
      timeframe: "Immediate",
      impact: "Medium-High",
      affectedSectors: ["Energy", "Metals", "Agriculture", "Transportation"],
      color: "border-yellow-300 bg-yellow-50",
      iconColor: "text-yellow-600"
    },
    {
      id: 4,
      title: "Currency Fluctuations",
      shortDescription: "Currency movements affect corporate earnings",
      fullDescription: "Geopolitical uncertainty weakens local currencies against the USD. Export-oriented companies benefit, while import-heavy sectors suffer due to higher raw material costs.",
      icon: <DollarSign className="w-6 h-6" />,
      timeframe: "Short-term",
      impact: "Medium",
      affectedSectors: ["Exporters", "Importers", "IT Services", "Pharma"],
      color: "border-green-300 bg-green-50",
      iconColor: "text-green-600"
    },
    {
      id: 5,
      title: "Interest Rate & Inflation Impact",
      shortDescription: "Supply shocks lead to inflation and rate hikes",
      fullDescription: "Supply shocks caused by global conflicts raise inflation. Central banks respond with rate hikes, which reduces liquidity and leads to market corrections.",
      icon: <BarChart3 className="w-6 h-6" />,
      timeframe: "Medium-term",
      impact: "High",
      affectedSectors: ["Banking", "Real Estate", "Consumer Discretionary"],
      color: "border-purple-300 bg-purple-50",
      iconColor: "text-purple-600"
    },
    {
      id: 6,
      title: "Sector Rotation",
      shortDescription: "Winners and losers emerge during instability",
      fullDescription: "Defense, energy, commodities, and cybersecurity stocks often outperform during geopolitical instability. Aviation, tourism, banking, and consumer sectors generally see sell-offs.",
      icon: <Factory className="w-6 h-6" />,
      timeframe: "Short-term",
      impact: "Medium",
      affectedSectors: ["Defense", "Cybersecurity", "Aviation", "Tourism"],
      color: "border-indigo-300 bg-indigo-50",
      iconColor: "text-indigo-600"
    },
    {
      id: 7,
      title: "FII Capital Flow Shifts",
      shortDescription: "Foreign investors move to safer markets",
      fullDescription: "FIIs pull out capital from emerging markets during instability and move toward safer developed markets. This withdrawal puts pressure on domestic indices like NIFTY and SENSEX.",
      icon: <Users className="w-6 h-6" />,
      timeframe: "Immediate",
      impact: "High",
      affectedSectors: ["Emerging Markets", "Domestic Indices"],
      color: "border-pink-300 bg-pink-50",
      iconColor: "text-pink-600"
    },
    {
      id: 8,
      title: "Policy-Driven Reactions",
      shortDescription: "Government policies create immediate market impact",
      fullDescription: "Trade restrictions, sanctions, tariff changes, or international agreements can directly influence sector outlooks — especially IT, pharma, manufacturing, and export businesses.",
      icon: <Building className="w-6 h-6" />,
      timeframe: "Immediate",
      impact: "Medium",
      affectedSectors: ["IT Services", "Pharma", "Manufacturing", "Exports"],
      color: "border-teal-300 bg-teal-50",
      iconColor: "text-teal-600"
    },
    {
      id: 9,
      title: "Global Market Correlation",
      shortDescription: "Markets move together during geopolitical shocks",
      fullDescription: "During geopolitical shocks, global markets move together. Indian markets react strongly to events in the US, Europe, and Middle East due to high interdependence.",
      icon: <ArrowUpDown className="w-6 h-6" />,
      timeframe: "Short-term",
      impact: "Medium",
      affectedSectors: ["Global Indices", "Correlated Markets"],
      color: "border-cyan-300 bg-cyan-50",
      iconColor: "text-cyan-600"
    },
    {
      id: 10,
      title: "Long-term Economic Shifts",
      shortDescription: "Geopolitical shifts shape long-term trends",
      fullDescription: "Large-scale geopolitical shifts — such as new trade blocs, political realignments, global leadership changes — shape long-term growth expectations, sector themes, and investment cycles.",
      icon: <Target className="w-6 h-6" />,
      timeframe: "Long-term",
      impact: "Low-Medium",
      affectedSectors: ["All sectors", "Global trade", "Investment themes"],
      color: "border-orange-300 bg-orange-50",
      iconColor: "text-orange-600"
    }
  ];

  const timelineData = [
    { time: "Immediate", items: ["Volatility Spikes", "Commodity Reactions", "FII Outflows", "Policy Reactions"] },
    { time: "Short-term", items: ["Risk Sentiment", "Currency Moves", "Sector Rotation", "Market Correlation"] },
    { time: "Medium-term", items: ["Rate Hikes", "Earnings Impact"] },
    { time: "Long-term", items: ["Economic Power Shifts", "Investment Cycles"] }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-[#144443] rounded-2xl mb-6">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Geopolitical Impact Timeline & Analysis
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Understanding how global events unfold in financial markets across different timeframes
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side - Timeline */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sticky top-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                <Clock className="w-5 h-5 mr-2 text-blue-600" />
                Impact Timeline
              </h3>
              
              <div className="space-y-6">
                {timelineData.map((phase, index) => (
                  <div key={phase.time} className="relative">
                    {/* Timeline Connector */}
                    {index < timelineData.length - 1 && (
                      <div className="absolute left-4 top-8 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 to-transparent"></div>
                    )}
                    
                    <div className="flex items-start space-x-4">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        phase.time === "Immediate" ? "bg-red-100 text-red-600" :
                        phase.time === "Short-term" ? "bg-yellow-100 text-yellow-600" :
                        phase.time === "Medium-term" ? "bg-green-100 text-green-600" :
                        "bg-blue-100 text-blue-600"
                      }`}>
                        <span className="text-sm font-bold">{index + 1}</span>
                      </div>
                      
                      <div className="flex-1">
                        <h4 className={`font-semibold text-sm mb-2 ${
                          phase.time === "Immediate" ? "text-red-700" :
                          phase.time === "Short-term" ? "text-yellow-700" :
                          phase.time === "Medium-term" ? "text-green-700" :
                          "text-blue-700"
                        }`}>
                          {phase.time}
                        </h4>
                        
                        <ul className="space-y-1">
                          {phase.items.map((item, idx) => (
                            <li key={idx} className="text-xs text-gray-600 flex items-center">
                              <div className="w-1.5 h-1.5 rounded-full bg-gray-400 mr-2"></div>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Key Metrics */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-4">Market Response Pattern</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Immediate Reactions</span>
                      <span className="font-medium">High Volatility</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full w-3/4"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Sector Impact</span>
                      <span className="font-medium">Selective</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-500 rounded-full w-1/2"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Recovery Time</span>
                      <span className="font-medium">Weeks to Months</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 rounded-full w-1/3"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Accordion */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {effects.map((effect, index) => (
                <div
                  key={effect.id}
                  className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                    activeIndex === index ? 'shadow-xl' : 'shadow-md'
                  } ${effect.color}`}
                >
                  <button
                    onClick={() => setActiveIndex(activeIndex === index ? -1 : index)}
                    className="w-full p-6 text-left hover:bg-white/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`p-3 rounded-xl bg-white ${effect.iconColor}`}>
                          {effect.icon}
                        </div>
                        <div>
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl font-bold text-gray-300">#{effect.id}</span>
                            <h3 className="text-lg font-bold text-gray-900">{effect.title}</h3>
                          </div>
                          <p className="text-gray-600 mt-1">{effect.shortDescription}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-700">{effect.timeframe}</div>
                          <div className={`text-xs px-2 py-1 rounded-full ${
                            effect.impact === 'High' 
                              ? 'bg-red-100 text-red-800'
                              : effect.impact === 'Medium' 
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {effect.impact} Impact
                          </div>
                        </div>
                        <div className="text-gray-400">
                          {activeIndex === index ? (
                            <ChevronUp className="w-5 h-5" />
                          ) : (
                            <ChevronDown className="w-5 h-5" />
                          )}
                        </div>
                      </div>
                    </div>
                  </button>

                  {activeIndex === index && (
                    <div className="px-6 pb-6">
                      <div className="pt-4 border-t border-gray-200">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                              <AlertCircle className="w-4 h-4 mr-2" />
                              Effect Description
                            </h4>
                            <p className="text-gray-700 leading-relaxed">
                              {effect.fullDescription}
                            </p>
                          </div>
                          
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-3">Affected Sectors</h4>
                            <div className="flex flex-wrap gap-2">
                              {effect.affectedSectors.map((sector, idx) => (
                                <span
                                  key={idx}
                                  className="px-3 py-1 bg-white/50 text-gray-700 text-xs rounded-full border border-gray-300"
                                >
                                  {sector}
                                </span>
                              ))}
                            </div>
                            
                            <div className="mt-4">
                              <h4 className="font-semibold text-gray-900 mb-2">Trading Implications</h4>
                              <div className="flex items-center space-x-4 text-sm">
                                <div className="flex items-center">
                                  {effect.impact === 'High' ? (
                                    <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
                                  ) : (
                                    <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                                  )}
                                  <span className="text-gray-600">
                                    {effect.impact === 'High' ? 'Reduce Exposure' : 'Selective Opportunities'}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Summary Card */}
            <div className="mt-8 bg-gradient-to-r from-gray-900 to-black rounded-2xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4 text-white">Strategic Insights</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3 text-blue-300">Risk Management Strategies</h4>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                      Hedge with safe-haven assets during tensions
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                      Diversify across uncorrelated sectors
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                      Monitor FII flows for early warning signals
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3 text-green-300">Opportunity Areas</h4>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                      Defense and cybersecurity sectors during conflicts
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                      Export-oriented companies during currency depreciation
                    </li>
                    <li className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                      Commodity producers during supply disruptions
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeopoliticalEffectsAccordion;