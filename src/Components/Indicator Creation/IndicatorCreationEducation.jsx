import React, { useState } from 'react';
import {
  Code,
  TrendingUp,
  TrendingDown,
  Zap,
  AlertCircle,
  LineChart,
  BarChart3,
  Filter,
  Target,
  Cpu,
  PlayCircle,
  Download,
  BookOpen,
  GraduationCap,
  Layers,
  Eye,
  Settings,
  TestTube,
  Palette,
  AlertTriangle
} from 'lucide-react';

const IndicatorCreationEducation = () => {
  const [activeModule, setActiveModule] = useState('basics');

  const learningModules = [
    {
      id: 'basics',
      title: "Pine Script Fundamentals",
      description: "Learn the building blocks of TradingView's scripting language",
      icon: <Code className="w-5 h-5" />,
      color: "from-blue-500 to-cyan-500",
      topics: [
        "Understanding Pine Script syntax",
        "Variables and data types",
        "Built-in functions overview",
        "Plotting basics"
      ],
      difficulty: "Beginner",
      duration: "1.5 hours"
    },
    {
      id: 'trend',
      title: "Trend Indicator Creation",
      description: "Build custom tools for trend detection and analysis",
      icon: <TrendingUp className="w-5 h-5" />,
      color: "from-green-500 to-emerald-500",
      topics: [
        "Moving average variations",
        "Trend strength indicators",
        "Custom trend formulas",
        "Multi-timeframe analysis"
      ],
      difficulty: "Intermediate",
      duration: "2 hours"
    },
    {
      id: 'momentum',
      title: "Momentum & Oscillator Tools",
      description: "Create custom momentum indicators and oscillators",
      icon: <Zap className="w-5 h-5" />,
      color: "from-purple-500 to-pink-500",
      topics: [
        "RSI-based custom indicators",
        "Stochastic variations",
        "Momentum divergence tools",
        "Overbought/oversold detectors"
      ],
      difficulty: "Intermediate",
      duration: "2.5 hours"
    },
    {
      id: 'zones',
      title: "Zone Detection Automation",
      description: "Automatically detect demand and supply zones",
      icon: <Layers className="w-5 h-5" />,
      color: "from-orange-500 to-yellow-500",
      topics: [
        "Price structure detection",
        "Zone plotting algorithms",
        "Retest identification",
        "Zone strength calculation"
      ],
      difficulty: "Advanced",
      duration: "3 hours"
    }
  ];

  const pineScriptBasics = [
    {
      concept: "Variables & Data Types",
      description: "Understanding how to store and manipulate data",
      examples: [
        "var int myLength = 14",
        "var float rsiValue = rsi(close, 14)",
        "var bool isBullish = close > open",
        "var string labelText = 'Signal'"
      ],
      importance: "Fundamental"
    },
    {
      concept: "Built-in Functions",
      description: "Pre-built functions for common calculations",
      examples: [
        "sma(source, length) - Simple moving average",
        "rsi(source, length) - Relative Strength Index",
        "high/low[1] - Previous bar values",
        "plot(series, color) - Plot data on chart"
      ],
      importance: "Essential"
    },
    {
      concept: "Plotting & Visuals",
      description: "Displaying indicators on charts",
      examples: [
        "plot(series, color=color.blue)",
        "hline(level, 'Resistance', color.red)",
        "bgcolor(condition ? color.green : na)",
        "label.new(x, y, 'Alert')"
      ],
      importance: "Practical"
    },
    {
      concept: "Conditional Logic",
      description: "Creating rules and conditions",
      examples: [
        "if rsi > 70 then 'Overbought'",
        "crossover(maFast, maSlow)",
        "barstate.islast for current bar",
        "ta.change(series) for change detection"
      ],
      importance: "Core"
    }
  ];

  const educationalExamples = [
    {
      type: "Simple Moving Average",
      code: `//@version=5
indicator("My MA", overlay=true)
length = input.int(20, "MA Length")
ma = ta.sma(close, length)
plot(ma, color=color.blue, linewidth=2)`,
      explanation: "Basic moving average with customizable length",
      application: "Trend direction identification"
    },
    {
      type: "Custom RSI with Alerts",
      code: `//@version=5
indicator("RSI Alert", overlay=false)
rsiLength = input.int(14, "RSI Length")
rsiValue = ta.rsi(close, rsiLength)
overbought = 70
oversold = 30

plot(rsiValue, "RSI", color=color.purple)
hline(overbought, "Overbought", color=color.red)
hline(oversold, "Oversold", color=color.green)

alertcondition(rsiValue > overbought, "Overbought Alert", "RSI above 70")
alertcondition(rsiValue < oversold, "Oversold Alert", "RSI below 30")`,
      explanation: "RSI with visual levels and trading alerts",
      application: "Momentum and reversal signals"
    },
    {
      type: "Demand Zone Detector",
      code: `//@version=5
indicator("Demand Zones", overlay=true)
zoneLength = input.int(5, "Lookback Bars")

// Find swing lows
isSwingLow = low[1] < low[zoneLength] and low[1] < low

// Plot zones
bgcolor(isSwingLow ? color.new(color.green, 90) : na, 
        title="Demand Zone")
label.new(bar_index[1], low[1], "Demand", 
          color=color.green, style=label.style_label_up)`,
      explanation: "Automatically detects demand zones on charts",
      application: "Support level identification"
    }
  ];

  const learningResources = [
    {
      type: "Cheat Sheets",
      title: "Pine Script Quick Reference",
      description: "All essential functions and syntax in one PDF",
      items: ["Function list", "Syntax examples", "Common patterns", "Troubleshooting tips"],
      format: "PDF Download"
    },
    {
      type: "Code Templates",
      title: "Ready-to-Use Templates",
      description: "Pre-built indicator templates you can customize",
      items: ["Trend indicators", "Oscillators", "Zone detectors", "Alert systems"],
      format: "Pine Script Files"
    },
    {
      type: "Video Tutorials",
      title: "Step-by-Step Tutorials",
      description: "Video guides for building different indicators",
      items: ["Beginner series", "Advanced techniques", "Real projects", "Debugging tips"],
      format: "Video Library"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl mb-6">
            <Cpu className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Indicator Creation Masterclass
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn to create custom trading indicators using Pine Script on TradingView
          </p>
        </div>

        {/* Learning Modules */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Learning Path Modules</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {learningModules.map((module) => (
              <button
                key={module.id}
                onClick={() => setActiveModule(module.id)}
                className={`text-left p-6 rounded-2xl border-2 transition-all ${
                  activeModule === module.id
                    ? `bg-gradient-to-r ${module.color} text-white shadow-xl`
                    : 'bg-white border-gray-200 text-gray-900 hover:shadow-lg'
                }`}
              >
                <div className="flex items-center mb-4">
                  <div className={`p-3 rounded-xl ${
                    activeModule === module.id ? 'bg-white/20' : 'bg-gray-100'
                  }`}>
                    {module.icon}
                  </div>
                  <div className="ml-3">
                    <div className={`text-xs px-2 py-1 rounded-full ${
                      module.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                      module.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {module.difficulty}
                    </div>
                  </div>
                </div>
                <h3 className="font-bold mb-2">{module.title}</h3>
                <p className={`text-sm mb-3 ${
                  activeModule === module.id ? 'text-white/90' : 'text-gray-600'
                }`}>
                  {module.description}
                </p>
                <div className="space-y-1">
                  {module.topics.slice(0, 2).map((topic, idx) => (
                    <div key={idx} className="flex items-center text-sm">
                      <div className={`w-2 h-2 rounded-full mr-2 ${
                        activeModule === module.id ? 'bg-white' : 
                        module.color.includes('blue') ? 'bg-blue-500' :
                        module.color.includes('green') ? 'bg-green-500' :
                        module.color.includes('purple') ? 'bg-purple-500' : 'bg-orange-500'
                      }`}></div>
                      {topic}
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-xs opacity-80">
                  {module.duration} • {module.topics.length} topics
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Active Module Content */}
        <div className="mb-12">
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center">
                <div className={`p-4 rounded-xl bg-gradient-to-r ${
                  learningModules.find(m => m.id === activeModule)?.color
                } text-white mr-4`}>
                  {learningModules.find(m => m.id === activeModule)?.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {learningModules.find(m => m.id === activeModule)?.title}
                  </h3>
                  <p className="text-gray-600">
                    {learningModules.find(m => m.id === activeModule)?.description}
                  </p>
                </div>
              </div>
              <div className="text-sm text-gray-500">
                {learningModules.find(m => m.id === activeModule)?.difficulty} Level
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Learning Objectives</h4>
                <ul className="space-y-3">
                  {learningModules.find(m => m.id === activeModule)?.topics.map((topic, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 flex-shrink-0">
                        {idx + 1}
                      </div>
                      <span className="text-gray-700">{topic}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 p-6 bg-gray-50 rounded-xl">
                  <h5 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <PlayCircle className="w-5 h-5 mr-2 text-blue-600" />
                    Educational Exercise
                  </h5>
                  <p className="text-sm text-gray-600 mb-4">
                    Create your first indicator based on the concepts learned in this module. 
                    Start with a simple moving average and add customization options.
                  </p>
                  <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
                    Start Exercise
                  </button>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Key Concepts</h4>
                <div className="space-y-4">
                  {pineScriptBasics.map((basics, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <h5 className="font-medium text-gray-900">{basics.concept}</h5>
                        <span className="text-xs px-2 py-1 bg-purple-100 text-purple-800 rounded-full">
                          {basics.importance}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{basics.description}</p>
                      <div className="space-y-1">
                        {basics.examples.map((example, exIdx) => (
                          <div key={exIdx} className="text-xs font-mono bg-gray-800 text-gray-200 p-2 rounded">
                            {example}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Code Examples */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Pine Script Code Examples</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {educationalExamples.map((example, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white mr-3">
                    <Code className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-gray-900">{example.type}</h3>
                </div>
                
                <div className="mb-4">
                  <div className="text-sm font-medium text-gray-700 mb-2">Code:</div>
                  <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-xs overflow-x-auto">
                    {example.code}
                  </pre>
                </div>
                
                <div className="mb-3">
                  <div className="text-sm font-medium text-gray-700 mb-1">Explanation:</div>
                  <p className="text-sm text-gray-600">{example.explanation}</p>
                </div>
                
                <div className="pt-3 border-t border-gray-200">
                  <div className="text-sm text-gray-500 mb-1">Application:</div>
                  <div className="text-sm text-gray-700">{example.application}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Resources */}
        <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-8 text-white text-center">Learning Resources</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {learningResources.map((resource, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <div className="p-2 rounded-lg bg-blue-500/20 text-blue-300 mr-3">
                    <Download className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-300 mb-1">{resource.type}</div>
                    <h4 className="font-semibold text-white">{resource.title}</h4>
                  </div>
                </div>
                
                <p className="text-gray-300 text-sm mb-4">{resource.description}</p>
                
                <div className="mb-4">
                  <div className="text-sm text-gray-300 mb-2">Includes:</div>
                  <ul className="space-y-1">
                    {resource.items.map((item, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-300">
                        <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-4 border-t border-white/20">
                  <div className="text-sm text-gray-300 mb-2">Format: {resource.format}</div>
                  <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg">
                    Download Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndicatorCreationEducation;