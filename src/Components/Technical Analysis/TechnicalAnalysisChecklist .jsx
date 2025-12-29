import React, { useState } from 'react';
import {
  CheckCircle,
  XCircle,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Target,
  Zap,
  BarChart3,
  Clock,
  Layers,
  Filter,
  PieChart,
  Eye,
  Shield,
  Activity,
  DollarSign,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const TechnicalAnalysisChecklist = () => {
  const [checkedItems, setCheckedItems] = useState({});
  const [expandedSections, setExpandedSections] = useState({
    preMarket: true,
    analysis: true,
    execution: true,
    management: true
  });

  const checklist = {
    preMarket: {
      title: "Pre-Market Analysis",
      icon: <Eye className="w-5 h-5" />,
      color: "bg-blue-50 border-blue-200",
      items: [
        { id: 'pm1', text: "Check overnight global market performance", weight: 10 },
        { id: 'pm2', text: "Review major economic news & events", weight: 15 },
        { id: 'pm3', text: "Analyze sector performance trends", weight: 10 },
        { id: 'pm4', text: "Identify market breadth indicators", weight: 10 },
        { id: 'pm5', text: "Check pre-market gap movements", weight: 15 }
      ]
    },
    analysis: {
      title: "Chart Analysis & Setup Identification",
      icon: <BarChart3 className="w-5 h-5" />,
      color: "bg-green-50 border-green-200",
      items: [
        { id: 'a1', text: "Mark fresh demand/supply zones on daily chart", weight: 20 },
        { id: 'a2', text: "Identify key support/resistance levels", weight: 15 },
        { id: 'a3', text: "Analyze trend direction across multiple timeframes", weight: 15 },
        { id: 'a4', text: "Look for candlestick patterns at key levels", weight: 10 },
        { id: 'a5', text: "Check volume profile for confirmation", weight: 10 },
        { id: 'a6', text: "Assess zone credibility and strength", weight: 15 },
        { id: 'a7', text: "Look for multi-timeframe confluence", weight: 15 }
      ]
    },
    execution: {
      title: "Trade Execution Checklist",
      icon: <Target className="w-5 h-5" />,
      color: "bg-purple-50 border-purple-200",
      items: [
        { id: 'e1', text: "Calculate exact entry price based on zone", weight: 10 },
        { id: 'e2', text: "Set stop loss beyond zone boundary", weight: 20 },
        { id: 'e3', text: "Define target based on next supply/demand zone", weight: 15 },
        { id: 'e4', text: "Calculate position size (max 2% risk)", weight: 25 },
        { id: 'e5', text: "Check risk/reward ratio (minimum 1:2)", weight: 15 },
        { id: 'e6', text: "Place limit order at entry level", weight: 10 },
        { id: 'e7', text: "Set alerts for entry trigger", weight: 5 }
      ]
    },
    management: {
      title: "Trade Management Rules",
      icon: <Shield className="w-5 h-5" />,
      color: "bg-orange-50 border-orange-200",
      items: [
        { id: 'm1', text: "Move stop loss to breakeven at 1:1 R/R", weight: 20 },
        { id: 'm2', text: "Take partial profits at 1:1 R/R", weight: 15 },
        { id: 'm3', text: "Trail stop loss using recent swing points", weight: 20 },
        { id: 'm4', text: "Monitor volume for continuation signals", weight: 10 },
        { id: 'm5', text: "Watch for opposing zone rejection", weight: 15 },
        { id: 'm6', text: "Exit if price stays stagnant for extended period", weight: 10 },
        { id: 'm7', text: "Journal trade details for review", weight: 10 }
      ]
    }
  };

  const toggleCheck = (itemId) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const calculateScore = () => {
    const totalWeight = Object.values(checklist).reduce(
      (sum, section) => sum + section.items.reduce((s, item) => s + item.weight, 0),
      0
    );
    
    const achievedWeight = Object.values(checklist).reduce(
      (sum, section) => sum + section.items.reduce((s, item) => 
        s + (checkedItems[item.id] ? item.weight : 0), 0),
      0
    );

    return {
      score: Math.round((achievedWeight / totalWeight) * 100),
      completed: Object.keys(checkedItems).filter(id => checkedItems[id]).length,
      total: Object.values(checklist).reduce((sum, section) => sum + section.items.length, 0)
    };
  };

  const scoreData = calculateScore();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl mb-6">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Technical Analysis Trading Checklist
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A systematic approach to ensure disciplined trading and consistent results
          </p>
        </div>

        {/* Score Card */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-6 text-white">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-2">Your Trading Readiness Score</h3>
                <p className="text-blue-100">
                  Complete the checklist to improve your trading discipline
                </p>
              </div>
              <div className="text-center mt-4 md:mt-0">
                <div className="text-5xl font-bold mb-1">{scoreData.score}%</div>
                <div className="text-blue-200">
                  {scoreData.completed} of {scoreData.total} items completed
                </div>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-6">
              <div className="h-3 bg-white/30 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-green-400 to-yellow-400 rounded-full transition-all duration-500"
                  style={{ width: `${scoreData.score}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-sm mt-2">
                <span className="text-blue-200">Beginner</span>
                <span className="text-blue-200">Intermediate</span>
                <span className="text-blue-200">Advanced</span>
                <span className="text-blue-200">Pro Trader</span>
              </div>
            </div>
          </div>
        </div>

        {/* Checklist Sections */}
        <div className="space-y-6">
          {Object.entries(checklist).map(([sectionKey, section]) => (
            <div key={sectionKey} className={`border rounded-2xl overflow-hidden ${section.color}`}>
              <button
                onClick={() => toggleSection(sectionKey)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-white/50 transition-colors"
              >
                <div className="flex items-center">
                  <div className="p-2 rounded-lg bg-white text-blue-600 mr-3">
                    {section.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{section.title}</h3>
                    <p className="text-sm text-gray-600">
                      {section.items.filter(item => checkedItems[item.id]).length} of {section.items.length} completed
                    </p>
                  </div>
                </div>
                <div className="text-gray-400">
                  {expandedSections[sectionKey] ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </button>

              {expandedSections[sectionKey] && (
                <div className="px-6 pb-6">
                  <div className="space-y-3">
                    {section.items.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => toggleCheck(item.id)}
                        className={`flex items-start p-4 rounded-xl cursor-pointer transition-all ${
                          checkedItems[item.id]
                            ? 'bg-white shadow-sm border border-green-200'
                            : 'bg-white/70 hover:bg-white'
                        }`}
                      >
                        <div className="flex-shrink-0 mt-1">
                          {checkedItems[item.id] ? (
                            <CheckCircle className="w-5 h-5 text-green-500" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                          )}
                        </div>
                        <div className="ml-4 flex-1">
                          <p className={`font-medium ${
                            checkedItems[item.id] ? 'text-gray-900' : 'text-gray-700'
                          }`}>
                            {item.text}
                          </p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs text-gray-500">
                              Weight: <span className="font-semibold">{item.weight} points</span>
                            </span>
                            {checkedItems[item.id] && (
                              <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full">
                                Completed
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick Reference */}
        <div className="mt-12 bg-[#144443] from-gray-900 to-black rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-6 text-center text-white">Quick Reference Rules</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold mb-4 text-blue-500 flex items-center">
                <Zap className="w-5 h-5 mr-2" />
                Do's
              </h4>
              <ul className="space-y-3">
                <li className="flex items-center text-green-300">
                  <CheckCircle className="w-4 h-4 mr-3" />
                  Always wait for price to retest zones
                </li>
                <li className="flex items-center text-green-300">
                  <CheckCircle className="w-4 h-4 mr-3" />
                  Trade with trend alignment
                </li>
                <li className="flex items-center text-green-300">
                  <CheckCircle className="w-4 h-4 mr-3" />
                  Use multiple timeframe analysis
                </li>
                <li className="flex items-center text-green-300">
                  <CheckCircle className="w-4 h-4 mr-3" />
                  Follow risk management rules strictly
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-red-500 flex items-center">
                <AlertCircle className="w-5 h-5 mr-2" />
                Don'ts
              </h4>
              <ul className="space-y-3">
                <li className="flex items-center text-red-300">
                  <XCircle className="w-4 h-4 mr-3" />
                  Don't trade against the trend
                </li>
                <li className="flex items-center text-red-300">
                  <XCircle className="w-4 h-4 mr-3" />
                  Don't risk more than 2% per trade
                </li>
                <li className="flex items-center text-red-300">
                  <XCircle className="w-4 h-4 mr-3" />
                  Don't trade without a clear plan
                </li>
                <li className="flex items-center text-red-300">
                  <XCircle className="w-4 h-4 mr-3" />
                  Don't chase trades
                </li>
              </ul>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="mt-8 pt-8 border-t border-white/20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">85%+</div>
                <div className="text-sm text-gray-300">Minimum score to trade</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">1:2</div>
                <div className="text-sm text-gray-300">Minimum risk/reward</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">2%</div>
                <div className="text-sm text-gray-300">Max risk per trade</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-400">0</div>
                <div className="text-sm text-gray-300">Emotional trades allowed</div>
              </div>
            </div>
          </div>
        </div>

        {/* Reset Button */}
        <div className="mt-8 text-center">
          <button
            onClick={() => setCheckedItems({})}
            className="px-6 py-3 theme-btn btn-style-one font-medium rounded-xl hover:shadow-lg transition-all"
          >
            Reset Checklist
          </button>
          <p className="text-gray-500 text-sm mt-2">
            Start fresh for your next trading session
          </p>
        </div>
      </div>
    </div>
  );
};

export default TechnicalAnalysisChecklist;