import React, { useState } from 'react';
import {
  Filter,
  Search,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Building,
  Users,
  Target,
  Download,
  Sliders,
  CheckCircle,
  AlertTriangle,
  BookOpen,
  GraduationCap,
  BarChart3,
  PieChart,
  RefreshCw,
  ArrowRight,
  Shield,
  Zap
} from 'lucide-react';

const StockScreenerEducation = () => {
  const [activeStrategy, setActiveStrategy] = useState('quality');

  const screeningStrategies = [
    {
      id: 'quality',
      name: 'Quality Investing',
      description: 'Find companies with strong fundamentals and competitive advantages',
      icon: <Shield className="w-5 h-5" />,
      color: 'from-blue-500 to-cyan-500',
      filters: [
        { parameter: 'ROE', condition: '> 15%', description: 'High return on equity' },
        { parameter: 'Debt to Equity', condition: '< 0.5', description: 'Low financial leverage' },
        { parameter: 'Profit Growth', condition: '> 10% (3Y CAGR)', description: 'Consistent profit growth' },
        { parameter: 'Operating Margin', condition: '> 15%', description: 'Strong operational efficiency' }
      ],
      logic: 'Focuses on companies with durable competitive advantages and strong financial health'
    },
    {
      id: 'value',
      name: 'Value Investing',
      description: 'Identify undervalued stocks trading below intrinsic value',
      icon: <DollarSign className="w-5 h-5" />,
      color: 'from-green-500 to-emerald-500',
      filters: [
        { parameter: 'P/E Ratio', condition: '< Sector Average', description: 'Undervalued relative to peers' },
        { parameter: 'P/B Ratio', condition: '< 1.5', description: 'Trading below book value' },
        { parameter: 'Dividend Yield', condition: '> 2%', description: 'Income generation' },
        { parameter: 'Current Ratio', condition: '> 1.5', description: 'Strong liquidity position' }
      ],
      logic: 'Seeks stocks trading at discount to their intrinsic value with margin of safety'
    },
    {
      id: 'growth',
      name: 'Growth Investing',
      description: 'Find companies with high growth potential',
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'from-purple-500 to-pink-500',
      filters: [
        { parameter: 'Revenue Growth', condition: '> 20% (3Y CAGR)', description: 'Rapid top-line growth' },
        { parameter: 'Profit Growth', condition: '> 25% (3Y CAGR)', description: 'Accelerating profitability' },
        { parameter: 'ROE', condition: '> 20%', description: 'Efficient capital utilization' },
        { parameter: 'Debt to Equity', condition: '< 1.0', description: 'Sustainable growth financing' }
      ],
      logic: 'Targets companies with above-average growth rates in revenues and earnings'
    },
    {
      id: 'dividend',
      name: 'Dividend Investing',
      description: 'Focus on stable companies with consistent dividend payouts',
      icon: <PieChart className="w-5 h-5" />,
      color: 'from-orange-500 to-yellow-500',
      filters: [
        { parameter: 'Dividend Yield', condition: '> 3%', description: 'Attractive income generation' },
        { parameter: 'Dividend Payout Ratio', condition: '< 60%', description: 'Sustainable payout' },
        { parameter: 'Dividend Growth', condition: '> 10% (5Y CAGR)', description: 'Growing dividends' },
        { parameter: 'Current Ratio', condition: '> 1.2', description: 'Financial stability' }
      ],
      logic: 'Prioritizes income generation through dividends with focus on sustainability'
    }
  ];

  const screenerParameters = [
    {
      category: 'Valuation Parameters',
      parameters: [
        { name: 'P/E Ratio', description: 'Price to Earnings ratio', typicalRange: '5-30 (varies by sector)' },
        { name: 'P/B Ratio', description: 'Price to Book value ratio', typicalRange: '0.5-5 (lower is better)' },
        { name: 'P/S Ratio', description: 'Price to Sales ratio', typicalRange: '0.5-3 (sector dependent)' },
        { name: 'Dividend Yield', description: 'Annual dividend per share/price', typicalRange: '0-10%' }
      ]
    },
    {
      category: 'Profitability Parameters',
      parameters: [
        { name: 'Return on Equity (ROE)', description: 'Net income/Shareholders equity', typicalRange: '>15% is good' },
        { name: 'Return on Assets (ROA)', description: 'Net income/Total assets', typicalRange: '>5% is acceptable' },
        { name: 'Operating Margin', description: 'Operating profit/Revenue', typicalRange: '>15% is strong' },
        { name: 'Net Profit Margin', description: 'Net profit/Revenue', typicalRange: '>8% is healthy' }
      ]
    },
    {
      category: 'Financial Health Parameters',
      parameters: [
        { name: 'Debt to Equity', description: 'Total debt/Shareholders equity', typicalRange: '<1.0 is safe' },
        { name: 'Current Ratio', description: 'Current assets/Current liabilities', typicalRange: '1.5-2.0 ideal' },
        { name: 'Interest Coverage', description: 'EBIT/Interest expense', typicalRange: '>3x is comfortable' },
        { name: 'Free Cash Flow', description: 'Operating cash flow - Capex', typicalRange: 'Positive is good' }
      ]
    }
  ];

  const educationalWorkflow = [
    {
      step: 1,
      title: 'Define Investment Strategy',
      description: 'Determine what type of stocks you want to find',
      tasks: [
        'Set investment objectives',
        'Define risk tolerance',
        'Choose time horizon',
        'Select investment style'
      ],
      tip: 'Your strategy determines which parameters to focus on'
    },
    {
      step: 2,
      title: 'Set Screening Criteria',
      description: 'Choose specific parameters and values',
      tasks: [
        'Select valuation parameters',
        'Set profitability thresholds',
        'Define financial health limits',
        'Choose growth requirements'
      ],
      tip: 'Start with broad criteria and narrow down gradually'
    },
    {
      step: 3,
      title: 'Run Initial Screen',
      description: 'Generate list of potential stocks',
      tasks: [
        'Apply screening criteria',
        'Review initial results',
        'Adjust parameters if needed',
        'Export candidate list'
      ],
      tip: 'Aim for 20-50 stocks in initial screen'
    },
    {
      step: 4,
      title: 'Deep Dive Analysis',
      description: 'Analyze shortlisted companies in detail',
      tasks: [
        'Read annual reports',
        'Analyze financial statements',
        'Study competitive position',
        'Review management quality'
      ],
      tip: 'Spend at least 2-3 hours on each shortlisted company'
    }
  ];

  const commonMistakes = [
    {
      mistake: 'Too Many Filters',
      description: 'Applying too many strict filters may eliminate good companies',
      solution: 'Start with 3-4 key parameters and refine gradually',
      example: 'Instead of ROE >20% AND Debt/Equity <0.5 AND P/E <15, start broader'
    },
    {
      mistake: 'Ignoring Sector Differences',
      description: 'Using same parameters across all sectors',
      solution: 'Compare with sector averages, not absolute numbers',
      example: 'IT companies have different P/E ranges vs. manufacturing companies'
    },
    {
      mistake: 'Overlooking Qualitative Factors',
      description: 'Relying only on quantitative screening',
      solution: 'Combine screening with qualitative analysis',
      example: 'Management quality, competitive advantage, industry trends matter'
    },
    {
      mistake: 'Chasing Past Performance',
      description: 'Focusing only on historical numbers',
      solution: 'Consider future prospects and industry trends',
      example: 'Past high growth doesn\'t guarantee future performance'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl mb-6">
            <Filter className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Stock Screening & Analysis Education
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn to use screening tools effectively to find investment opportunities
          </p>
        </div>

        {/* Screening Strategies */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Screening Strategies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {screeningStrategies.map((strategy) => (
              <button
                key={strategy.id}
                onClick={() => setActiveStrategy(strategy.id)}
                className={`text-left p-6 rounded-2xl border-2 transition-all ${
                  activeStrategy === strategy.id
                    ? `bg-gradient-to-r ${strategy.color} text-white shadow-xl`
                    : 'bg-white border-gray-200 text-gray-900 hover:shadow-lg'
                }`}
              >
                <div className="flex items-center mb-4">
                  <div className={`p-3 rounded-xl ${
                    activeStrategy === strategy.id ? 'bg-white/20' : 'bg-gray-100'
                  }`}>
                    {strategy.icon}
                  </div>
                  <div className="ml-3">
                    <h3 className="font-bold">{strategy.name}</h3>
                    <div className="text-xs opacity-80">Click to explore</div>
                  </div>
                </div>
                <p className={`text-sm mb-3 ${
                  activeStrategy === strategy.id ? 'text-white/90' : 'text-gray-600'
                }`}>
                  {strategy.description}
                </p>
                <div className="space-y-1">
                  {strategy.filters.slice(0, 2).map((filter, idx) => (
                    <div key={idx} className="flex items-center text-sm">
                      <div className={`w-2 h-2 rounded-full mr-2 ${
                        activeStrategy === strategy.id ? 'bg-white' : 
                        strategy.color.includes('blue') ? 'bg-blue-500' :
                        strategy.color.includes('green') ? 'bg-green-500' :
                        strategy.color.includes('purple') ? 'bg-purple-500' : 'bg-orange-500'
                      }`}></div>
                      {filter.parameter}: {filter.condition}
                    </div>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Active Strategy Details */}
        <div className="mb-12">
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center">
                <div className={`p-4 rounded-xl bg-gradient-to-r ${
                  screeningStrategies.find(s => s.id === activeStrategy)?.color
                } text-white mr-4`}>
                  {screeningStrategies.find(s => s.id === activeStrategy)?.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {screeningStrategies.find(s => s.id === activeStrategy)?.name} Strategy
                  </h3>
                  <p className="text-gray-600">
                    {screeningStrategies.find(s => s.id === activeStrategy)?.description}
                  </p>
                </div>
              </div>
              <div className="text-sm text-gray-500">
                Educational Module
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Screening Filters</h4>
                <div className="space-y-4">
                  {screeningStrategies.find(s => s.id === activeStrategy)?.filters.map((filter, index) => (
                    <div key={index} className="border border-gray-200 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium text-gray-900">{filter.parameter}</div>
                        <div className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                          {filter.condition}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">{filter.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Strategy Logic</h4>
                <div className="bg-gray-50 rounded-xl p-6 mb-6">
                  <p className="text-gray-700">
                    {screeningStrategies.find(s => s.id === activeStrategy)?.logic}
                  </p>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-6">
                  <h5 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Target className="w-5 h-5 mr-2 text-blue-600" />
                    Educational Exercise
                  </h5>
                  <p className="text-sm text-gray-600 mb-4">
                    Create your own screening criteria based on this strategy. 
                    Consider what additional parameters might be relevant for your investment goals.
                  </p>
                  <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
                    Download Exercise Worksheet
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Screening Parameters */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Common Screening Parameters</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {screenerParameters.map((category, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white mr-3">
                    <Sliders className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{category.category}</h3>
                </div>
                
                <div className="space-y-4">
                  {category.parameters.map((param, idx) => (
                    <div key={idx} className="pb-4 border-b border-gray-100 last:border-0">
                      <div className="font-medium text-gray-900 mb-1">{param.name}</div>
                      <div className="text-sm text-gray-600 mb-2">{param.description}</div>
                      <div className="text-xs text-gray-500">
                        Typical range: <span className="font-semibold">{param.typicalRange}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Screening Workflow */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">4-Step Screening Workflow</h2>
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {educationalWorkflow.map((step) => (
                <div key={step.step} className="border border-gray-200 rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
                      {step.step}
                    </div>
                    <div className="ml-4">
                      <h3 className="font-bold text-gray-900">{step.title}</h3>
                      <div className="text-sm text-gray-500">Step {step.step}</div>
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-4">{step.description}</p>
                  
                  <div className="mb-4">
                    <div className="text-sm font-medium text-gray-700 mb-2">Key Tasks:</div>
                    <ul className="space-y-1">
                      {step.tasks.map((task, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-center">
                          <ArrowRight className="w-3 h-3 text-purple-500 mr-2" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-100">
                    <div className="text-sm text-gray-500 mb-1">Educational Tip:</div>
                    <div className="text-sm text-gray-700">{step.tip}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Common Mistakes */}
        <div className="bg-[#144443] rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-8 text-white text-center">Common Screening Mistakes to Avoid</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {commonMistakes.map((mistake, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="flex items-start mb-4">
                  <div className="p-2 rounded-lg bg-red-500/20 text-red-300 mr-3">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{mistake.mistake}</h4>
                    <p className="text-sm text-gray-300 mb-3">{mistake.description}</p>
                  </div>
                </div>
                
                <div className="mb-3">
                  <div className="text-sm text-green-300 mb-1">Solution:</div>
                  <p className="text-sm text-gray-300">{mistake.solution}</p>
                </div>
                
                <div className="pt-3 border-t border-white/20">
                  <div className="text-sm text-gray-300 mb-1">Example:</div>
                  <div className="text-sm text-gray-300 italic">{mistake.example}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockScreenerEducation;