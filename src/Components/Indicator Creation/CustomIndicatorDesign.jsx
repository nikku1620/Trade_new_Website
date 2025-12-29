import React, { useState } from 'react';
import {
  Settings,
  TestTube,
  Target,
  LineChart,
  AlertCircle,
  Filter,
  Zap,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Eye,
  Palette,
  Download,
  Clock,
  ChartBar,
  PlayCircle,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Layers
} from 'lucide-react';

const CustomIndicatorDesign = () => {
  const [activeDesign, setActiveDesign] = useState('trend');

  const designPatterns = [
    {
      id: 'trend',
      title: "Trend Indicators",
      description: "Tools for identifying market direction and strength",
      icon: <TrendingUp className="w-5 h-5" />,
      color: "from-blue-500 to-cyan-500",
      examples: [
        {
          name: "Multi-MA System",
          description: "Multiple moving averages with cross signals",
          parameters: ["Fast MA", "Medium MA", "Slow MA", "Signal threshold"],
          codeSnippet: "crossover(maFast, maSlow)"
        },
        {
          name: "ADX Strength Meter",
          description: "Measures trend strength regardless of direction",
          parameters: ["ADX length", "Strength threshold", "Smoothing"],
          codeSnippet: "ta.adx(high, low, close, length)"
        }
      ]
    },
    {
      id: 'momentum',
      title: "Momentum Oscillators",
      description: "Custom oscillators for momentum analysis",
      icon: <Zap className="w-5 h-5" />,
      color: "from-purple-500 to-pink-500",
      examples: [
        {
          name: "Custom RSI",
          description: "Modified RSI with dynamic overbought/oversold",
          parameters: ["RSI length", "Upper band", "Lower band", "Smoothing"],
          codeSnippet: "ta.rsi(close, length)"
        },
        {
          name: "Stochastic Hybrid",
          description: "Combines Stochastic with momentum filters",
          parameters: ["%K period", "%D period", "Smoothing", "Signal line"],
          codeSnippet: "ta.stoch(close, high, low, length)"
        }
      ]
    },
    {
      id: 'volatility',
      title: "Volatility Tools",
      description: "Indicators for measuring market volatility",
      icon: <BarChart3 className="w-5 h-5" />,
      color: "from-green-500 to-emerald-500",
      examples: [
        {
          name: "ATR Bands",
          description: "Dynamic bands based on Average True Range",
          parameters: ["ATR length", "Band multiplier", "Smoothing"],
          codeSnippet: "ta.atr(length) * multiplier"
        },
        {
          name: "Volatility Ratio",
          description: "Custom volatility measurement indicator",
          parameters: ["Lookback period", "Ratio threshold", "Smoothing"],
          codeSnippet: "high[1] - low[1] / close"
        }
      ]
    },
    {
      id: 'zones',
      title: "Zone Detectors",
      description: "Automated supply and demand zone identification",
      icon: <Layers className="w-5 h-5" />,
      color: "from-orange-500 to-yellow-500",
      examples: [
        {
          name: "Demand Zone Finder",
          description: "Automatically detects potential demand zones",
          parameters: ["Zone lookback", "Minimum strength", "Zone width"],
          codeSnippet: "low[1] < low[lookback]"
        },
        {
          name: "Supply Zone Marker",
          description: "Identifies potential supply zones automatically",
          parameters: ["Zone sensitivity", "Confirmation bars", "Zone depth"],
          codeSnippet: "high[1] > high[lookback]"
        }
      ]
    }
  ];

  const backtestingWorkflow = [
    {
      step: 1,
      title: "Define Indicator Logic",
      description: "Clearly define what your indicator should calculate",
      tasks: [
        "Specify calculation formula",
        "Define input parameters",
        "Set default values",
        "Determine visual style"
      ],
      tip: "Write pseudo-code first, then convert to Pine Script"
    },
    {
      step: 2,
      title: "Code Implementation",
      description: "Translate logic into Pine Script code",
      tasks: [
        "Set up indicator properties",
        "Define variables and functions",
        "Implement calculations",
        "Add plot/visual commands"
      ],
      tip: "Test each section as you code to catch errors early"
    },
    {
      step: 3,
      title: "Visual Testing",
      description: "Test indicator on different charts and timeframes",
      tasks: [
        "Check on multiple symbols",
        "Test across timeframes",
        "Verify calculations",
        "Adjust visuals for clarity"
      ],
      tip: "Look for consistent behavior across different market conditions"
    },
    {
      step: 4,
      title: "Backtesting & Optimization",
      description: "Test historical performance and optimize parameters",
      tasks: [
        "Run historical backtests",
        "Analyze signal accuracy",
        "Optimize parameters",
        "Check for overfitting"
      ],
      tip: "Use multiple time periods for robust testing"
    }
  ];

  const alertSystems = [
    {
      type: "Condition Alerts",
      description: "Alerts triggered when conditions are met",
      examples: [
        "RSI crosses above 70 (Overbought)",
        "Price breaks above resistance",
        "Moving averages cross bullish",
        "Volume spikes above average"
      ],
      implementation: "alertcondition(condition, title, message)"
    },
    {
      type: "Price Alerts",
      description: "Alerts based on price levels",
      examples: [
        "Price reaches specific level",
        "Price breaks trendline",
        "Gap fill completion",
        "Key Fibonacci retracement"
      ],
      implementation: "ta.cross(close, alertLevel)"
    },
    {
      type: "Pattern Alerts",
      description: "Alerts for chart pattern formations",
      examples: [
        "Double top/bottom formation",
        "Head and shoulders pattern",
        "Bullish/bearish engulfing",
        "Triangle breakout"
      ],
      implementation: "pattern recognition logic"
    },
    {
      type: "Custom Signal Alerts",
      description: "Alerts based on custom indicator signals",
      examples: [
        "Custom oscillator divergence",
        "Zone retest confirmation",
        "Multi-indicator confluence",
        "Volume-price divergence"
      ],
      implementation: "Combined condition checks"
    }
  ];

  const educationalTips = [
    {
      tip: "Start Simple",
      description: "Begin with basic indicators and add complexity gradually. Get the core logic working before adding advanced features."
    },
    {
      tip: "Use Comments Liberally",
      description: "Add detailed comments to explain your code. This helps when revisiting code later or sharing with others."
    },
    {
      tip: "Test Across Markets",
      description: "Test your indicator on different market conditions - trending, ranging, volatile, and quiet periods."
    },
    {
      tip: "Avoid Curve Fitting",
      description: "Don't over-optimize parameters to fit past data perfectly. The indicator should work well in various conditions."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl mb-6">
            <Settings className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Custom Indicator Design & Backtesting
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Design sophisticated indicators and learn professional backtesting techniques
          </p>
        </div>

        {/* Design Patterns */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Indicator Design Patterns</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {designPatterns.map((pattern) => (
              <button
                key={pattern.id}
                onClick={() => setActiveDesign(pattern.id)}
                className={`text-left p-6 rounded-2xl border-2 transition-all ${
                  activeDesign === pattern.id
                    ? `bg-gradient-to-r ${pattern.color} text-white shadow-xl`
                    : 'bg-white border-gray-200 text-gray-900 hover:shadow-lg'
                }`}
              >
                <div className="flex items-center mb-4">
                  <div className={`p-3 rounded-xl ${
                    activeDesign === pattern.id ? 'bg-white/20' : 'bg-gray-100'
                  }`}>
                    {pattern.icon}
                  </div>
                  <div className="ml-3">
                    <h3 className="font-bold">{pattern.title}</h3>
                    <div className="text-xs opacity-80">Click to explore</div>
                  </div>
                </div>
                <p className={`text-sm mb-3 ${
                  activeDesign === pattern.id ? 'text-white/90' : 'text-gray-600'
                }`}>
                  {pattern.description}
                </p>
                <div className="space-y-1">
                  {pattern.examples.slice(0, 1).map((example, idx) => (
                    <div key={idx} className="flex items-center text-sm">
                      <div className={`w-2 h-2 rounded-full mr-2 ${
                        activeDesign === pattern.id ? 'bg-white' : 
                        pattern.color.includes('blue') ? 'bg-blue-500' :
                        pattern.color.includes('purple') ? 'bg-purple-500' :
                        pattern.color.includes('green') ? 'bg-green-500' : 'bg-orange-500'
                      }`}></div>
                      {example.name}
                    </div>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Active Design Details */}
        <div className="mb-12">
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center">
                <div className={`p-4 rounded-xl bg-gradient-to-r ${
                  designPatterns.find(d => d.id === activeDesign)?.color
                } text-white mr-4`}>
                  {designPatterns.find(d => d.id === activeDesign)?.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {designPatterns.find(d => d.id === activeDesign)?.title}
                  </h3>
                  <p className="text-gray-600">
                    {designPatterns.find(d => d.id === activeDesign)?.description}
                  </p>
                </div>
              </div>
              <div className="text-sm text-gray-500">
                Design Pattern
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Example Indicators</h4>
                <div className="space-y-6">
                  {designPatterns.find(d => d.id === activeDesign)?.examples.map((example, index) => (
                    <div key={index} className="border border-gray-200 rounded-xl p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h5 className="font-bold text-gray-900">{example.name}</h5>
                          <p className="text-sm text-gray-600 mt-1">{example.description}</p>
                        </div>
                        <div className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                          Example
                        </div>
                      </div>
                      
                      <div className="mb-3">
                        <div className="text-sm font-medium text-gray-700 mb-2">Parameters:</div>
                        <div className="flex flex-wrap gap-2">
                          {example.parameters.map((param, idx) => (
                            <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                              {param}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-sm font-medium text-gray-700 mb-2">Key Code Snippet:</div>
                        <div className="font-mono bg-gray-800 text-gray-200 p-3 rounded text-xs">
                          {example.codeSnippet}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6 mb-8">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                    <Target className="w-5 h-5 mr-2 text-green-600" />
                    Design Exercise
                  </h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Design your own {designPatterns.find(d => d.id === activeDesign)?.title.toLowerCase()} 
                    indicator. Consider:
                  </p>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-green-500 mr-2 mt-1.5"></div>
                      What problem will it solve?
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-green-500 mr-2 mt-1.5"></div>
                      What calculations are needed?
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-green-500 mr-2 mt-1.5"></div>
                      How will it be displayed on charts?
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-green-500 mr-2 mt-1.5"></div>
                      What parameters should users adjust?
                    </li>
                  </ul>
                  <button className="mt-4 px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700">
                    Download Design Worksheet
                  </button>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Pro Tips</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Keep calculations efficient for better performance
                    </li>
                    <li className="flex items-start text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Use descriptive variable names for readability
                    </li>
                    <li className="flex items-start text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Test with different parameter values
                    </li>
                    <li className="flex items-start text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Consider adding user customization options
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Backtesting Workflow */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">4-Step Backtesting Workflow</h2>
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {backtestingWorkflow.map((step) => (
                <div key={step.step} className="border border-gray-200 rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-white font-bold text-lg">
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
                          <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-100">
                    <div className="text-sm text-gray-500 mb-1">Expert Tip:</div>
                    <div className="text-sm text-gray-700">{step.tip}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alert Systems */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Alert System Design</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {alertSystems.map((system, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white mr-3">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{system.type}</h3>
                </div>
                
                <p className="text-gray-600 mb-4">{system.description}</p>
                
                <div className="mb-4">
                  <div className="text-sm font-medium text-gray-700 mb-2">Examples:</div>
                  <ul className="space-y-2">
                    {system.examples.map((example, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-600">
                        <div className="w-2 h-2 rounded-full bg-blue-500 mr-2 mt-1.5"></div>
                        {example}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-500 mb-1">Implementation:</div>
                  <div className="font-mono text-sm bg-gray-50 p-3 rounded text-blue-600">
                    {system.implementation}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Educational Tips */}
        <div className="bg-[#144443] rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-8 text-white text-center">Professional Design Tips</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {educationalTips.map((tip, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="flex items-start mb-4">
                  <div className="p-2 rounded-lg bg-green-500/20 text-green-300 mr-3">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{tip.tip}</h4>
                    <p className="text-sm text-gray-300">{tip.description}</p>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-white/20">
                  <div className="text-xs text-gray-400">
                    From professional indicator developers
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <button className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium rounded-xl hover:shadow-lg transition-all flex items-center justify-center mx-auto">
              <Download className="w-5 h-5 mr-2" />
              Download Complete Indicator Design Guide
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomIndicatorDesign;