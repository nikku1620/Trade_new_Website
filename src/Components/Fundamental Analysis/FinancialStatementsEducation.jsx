import React, { useState } from 'react';
import {
  FileText,
  Calculator,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Building,
  Target,
  PieChart,
  BarChart3,
  Shield,
  AlertTriangle,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  BookOpen,
  GraduationCap,
  Layers,
  Percent,
  Activity,
  ArrowRight
} from 'lucide-react';

const FinancialStatementsEducation = () => {
  const [expandedSection, setExpandedSection] = useState('income');

  const financialStatements = [
    {
      id: 'income',
      title: 'Income Statement',
      description: 'Shows company profitability over a period (quarterly/annually)',
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'from-green-500 to-emerald-500',
      components: [
        {
          name: 'Revenue / Total Income',
          description: 'Total sales or income generated from business operations',
          formula: null,
          example: 'If a company sells 10,000 units at ₹100 each: Revenue = 10,000 × ₹100 = ₹1,000,000'
        },
        {
          name: 'Cost of Goods Sold (COGS)',
          description: 'Direct costs attributable to production of goods sold',
          formula: null,
          example: 'Raw materials + Direct labor + Manufacturing overhead'
        },
        {
          name: 'Gross Profit',
          description: 'Profit after deducting COGS from revenue',
          formula: 'Revenue – COGS',
          example: 'Revenue ₹1,000,000 - COGS ₹600,000 = Gross Profit ₹400,000'
        },
        {
          name: 'Operating Profit (EBIT)',
          description: 'Profit from core operations before interest and taxes',
          formula: 'Gross Profit – Operating Expenses',
          example: 'Gross Profit ₹400,000 - OpEx ₹150,000 = EBIT ₹250,000'
        },
        {
          name: 'Net Profit (PAT)',
          description: 'Final profit after all expenses and taxes',
          formula: 'EBIT – Interest – Taxes',
          example: 'EBIT ₹250,000 - Interest ₹30,000 - Taxes ₹50,000 = PAT ₹170,000'
        },
        {
          name: 'Margins',
          description: 'Profitability expressed as percentage of revenue',
          formula: '(Profit / Revenue) × 100',
          example: 'Gross Margin = (400,000/1,000,000) × 100 = 40%'
        }
      ]
    },
    {
      id: 'balance',
      title: 'Balance Sheet',
      description: 'Snapshot of company financial position at a point in time',
      icon: <Layers className="w-5 h-5" />,
      color: 'from-blue-500 to-cyan-500',
      components: [
        {
          name: 'Total Assets',
          description: 'Everything the company owns or controls',
          formula: 'Current Assets + Non-Current Assets',
          example: 'Cash ₹50,000 + Inventory ₹100,000 + Property ₹500,000 = Total Assets ₹650,000'
        },
        {
          name: 'Current Assets',
          description: 'Assets expected to be converted to cash within one year',
          formula: null,
          example: 'Cash, Inventory, Accounts Receivable, Marketable Securities'
        },
        {
          name: 'Non-Current Assets',
          description: 'Long-term assets used in operations',
          formula: null,
          example: 'Property, Plant, Equipment, Intangible Assets, Long-term Investments'
        },
        {
          name: 'Total Liabilities',
          description: 'Everything the company owes to others',
          formula: 'Current Liabilities + Non-Current Liabilities',
          example: 'Short-term debt + Long-term debt + Accounts Payable'
        },
        {
          name: 'Equity',
          description: "Owners' claim on the company's assets",
          formula: 'Assets – Liabilities',
          example: 'Assets ₹650,000 - Liabilities ₹300,000 = Equity ₹350,000'
        },
        {
          name: 'Reserves & Surplus',
          description: 'Accumulated profits retained in business',
          formula: null,
          example: 'Retained earnings over the years after dividends'
        }
      ]
    },
    {
      id: 'cashflow',
      title: 'Cash Flow Statement',
      description: 'Shows actual cash movement in and out of business',
      icon: <DollarSign className="w-5 h-5" />,
      color: 'from-purple-500 to-pink-500',
      components: [
        {
          name: 'Operating Activities',
          description: 'Cash from core business operations',
          importance: 'Most important for assessing business health',
          example: 'Cash received from customers minus cash paid to suppliers/employees'
        },
        {
          name: 'Investing Activities',
          description: 'Cash used for investments in long-term assets',
          importance: 'Shows growth and capital expenditure',
          example: 'Purchase/sale of property, equipment, investments'
        },
        {
          name: 'Financing Activities',
          description: 'Cash from/for financing the business',
          importance: 'Shows how company raises capital',
          example: 'Issuing shares, taking loans, paying dividends'
        },
        {
          name: 'Free Cash Flow',
          description: 'Cash available after maintaining/expanding assets',
          formula: 'Operating Cash Flow – Capital Expenditure',
          example: 'Indicates ability to pay dividends, reduce debt, or grow'
        }
      ]
    }
  ];

  const marginTypes = [
    {
      name: 'Gross Profit Margin',
      formula: '(Gross Profit / Revenue) × 100',
      interpretation: 'How efficiently company produces goods/services',
      idealRange: 'Varies by industry: > 40% is excellent',
      calculation: 'Example: Revenue ₹1,000,000, Gross Profit ₹400,000 → Margin = 40%'
    },
    {
      name: 'Operating Margin',
      formula: '(Operating Profit / Revenue) × 100',
      interpretation: 'How efficiently company manages operations',
      idealRange: '> 15% is good for most industries',
      calculation: 'Example: Revenue ₹1,000,000, Op Profit ₹200,000 → Margin = 20%'
    },
    {
      name: 'Net Profit Margin',
      formula: '(Net Profit / Revenue) × 100',
      interpretation: 'Overall profitability after all expenses',
      idealRange: '> 8% is generally healthy',
      calculation: 'Example: Revenue ₹1,000,000, Net Profit ₹120,000 → Margin = 12%'
    }
  ];

  const educationalTips = [
    {
      tip: "Always read notes to accounts",
      description: "Financial statements alone don't tell the full story. Notes contain important details about accounting policies, assumptions, and contingencies."
    },
    {
      tip: "Compare across time periods",
      description: "Look for trends over 3-5 years rather than single period performance. Consistent growth is better than volatile results."
    },
    {
      tip: "Understand accounting policies",
      description: "Different companies may use different accounting methods. Understand these to make fair comparisons."
    },
    {
      tip: "Focus on cash flows",
      description: "Profit can be manipulated, but cash is harder to fake. Always check if profits are backed by cash flow."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-[#144443] rounded-2xl mb-6">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Financial Statements Educational Guide
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn to read, understand, and analyze company financial statements like a professional
          </p>
        </div>

        {/* Statement Types */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Three Core Financial Statements</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {financialStatements.map((statement) => (
              <button
                key={statement.id}
                onClick={() => setExpandedSection(statement.id)}
                className={`text-left p-6 rounded-2xl border-2 transition-all ${
                  expandedSection === statement.id
                    ? `bg-gradient-to-r ${statement.color} text-white shadow-xl`
                    : 'bg-white border-gray-200 text-gray-900 hover:shadow-lg'
                }`}
              >
                <div className="flex items-center mb-4">
                  <div className={`p-3 rounded-xl ${
                    expandedSection === statement.id ? 'bg-white/20' : 'bg-gray-100'
                  }`}>
                    {statement.icon}
                  </div>
                  <div className="ml-3">
                    <h3 className="text-lg font-bold">{statement.title}</h3>
                    <div className="text-sm opacity-80">
                      {statement.id === 'income' && 'Profitability Analysis'}
                      {statement.id === 'balance' && 'Financial Position'}
                      {statement.id === 'cashflow' && 'Cash Movement'}
                    </div>
                  </div>
                </div>
                <p className={`text-sm mb-4 ${
                  expandedSection === statement.id ? 'text-white/90' : 'text-gray-600'
                }`}>
                  {statement.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    {statement.components.length} key components
                  </div>
                  {expandedSection === statement.id ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Expanded Statement Details */}
        <div className="mb-12">
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
            {financialStatements.map((statement) => (
              expandedSection === statement.id && (
                <div key={statement.id}>
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center">
                      <div className={`p-4 rounded-xl bg-gradient-to-r ${statement.color} text-white mr-4`}>
                        {statement.icon}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">{statement.title}</h3>
                        <p className="text-gray-600">{statement.description}</p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">
                      Educational Module
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {statement.components.map((component, index) => (
                      <div key={index} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-bold text-gray-900">{component.name}</h4>
                          {component.importance && (
                            <span className="text-xs px-2 py-1 bg-purple-100 text-purple-800 rounded-full">
                              {component.importance}
                            </span>
                          )}
                        </div>
                        
                        {component.description && (
                          <p className="text-sm text-gray-600 mb-3">{component.description}</p>
                        )}
                        
                        {component.formula && (
                          <div className="mb-3">
                            <div className="text-sm font-medium text-gray-700 mb-1">Formula:</div>
                            <div className="font-mono bg-gray-50 p-3 rounded-lg text-blue-600">
                              {component.formula}
                            </div>
                          </div>
                        )}
                        
                        {component.example && (
                          <div>
                            <div className="text-sm font-medium text-gray-700 mb-1">Example:</div>
                            <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                              {component.example}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )
            ))}
          </div>
        </div>

        {/* Margin Analysis */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Profit Margin Analysis</h2>
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 border border-gray-200 rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {marginTypes.map((margin, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                  <div className="flex items-center mb-4">
                    <div className="p-2 rounded-lg bg-green-100 text-green-600 mr-3">
                      <Percent className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-gray-900">{margin.name}</h3>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-sm font-medium text-gray-700 mb-1">Formula:</div>
                    <div className="font-mono text-sm bg-gray-50 p-2 rounded text-blue-600">
                      {margin.formula}
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-sm font-medium text-gray-700 mb-1">Interpretation:</div>
                    <p className="text-sm text-gray-600">{margin.interpretation}</p>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-sm font-medium text-gray-700 mb-1">Ideal Range:</div>
                    <div className="text-sm font-semibold text-green-600">{margin.idealRange}</div>
                  </div>
                  
                  <div className="pt-3 border-t border-gray-100">
                    <div className="text-sm text-gray-500 mb-1">Example Calculation:</div>
                    <div className="text-xs text-gray-600">{margin.calculation}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Educational Tips */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Professional Analysis Tips</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {educationalTips.map((tip, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start mb-4">
                  <div className="p-2 rounded-lg bg-blue-100 text-blue-600 mr-3">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{tip.tip}</h4>
                    <p className="text-sm text-gray-600">{tip.description}</p>
                  </div>
                </div>
                
                <div className="flex items-center text-sm text-gray-500">
                  <Activity className="w-4 h-4 mr-2" />
                  <span>Advanced Analysis Technique</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialStatementsEducation;