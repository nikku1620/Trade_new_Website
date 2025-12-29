import React, { useState } from 'react';
import {
  Palette,
  Eye,
  Target,
  Zap,
  Layers,
  Filter,
  TrendingUp,
  TrendingDown,
  BarChart3,
  LineChart,
  Cpu,
  Settings,
  Download,
  PlayCircle,
  BookOpen,
  GraduationCap,
  AlertCircle,
  TestTube,
  RefreshCw,
  Grid,
  Sliders,
  Merge
} from 'lucide-react';

const AdvancedIndicatorStrategies = () => {
  const [activeStrategy, setActiveStrategy] = useState('hybrid');

  const advancedStrategies = [
    {
      id: 'hybrid',
      title: "Hybrid Indicators",
      description: "Combine multiple concepts into single powerful tools",
      icon: <Merge className="w-5 h-5" />,
      color: "from-purple-500 to-pink-500",
      concepts: [
        "Trend + Momentum combination",
        "Volume + Price action",
        "Multiple timeframe analysis",
        "Signal confirmation layers"
      ]
    },
    {
      id: 'multiTimeframe',
      title: "Multi-Timeframe",
      description: "Indicators that analyze across different timeframes",
      icon: <Layers className="w-5 h-5" />,
      color: "from-blue-500 to-cyan-500",
      concepts: [
        "Higher timeframe trend context",
        "Lower timeframe entry signals",
        "Timeframe alignment detection",
        "Divergence across timeframes"
      ]
    },
    {
      id: 'adaptive',
      title: "Adaptive Indicators",
      description: "Tools that adjust to market conditions automatically",
      icon: <Sliders className="w-5 h-5" />,
      color: "from-green-500 to-emerald-500",
      concepts: [
        "Volatility-based adjustments",
        "Market regime detection",
        "Dynamic parameter optimization",
        "Conditional logic switching"
      ]
    },
    {
      id: 'pattern',
      title: "Pattern Recognition",
      description: "Automated detection of chart patterns and structures",
      icon: <Grid className="w-5 h-5" />,
      color: "from-orange-500 to-yellow-500",
      concepts: [
        "Candlestick pattern detection",
        "Chart pattern identification",
        "Harmonic pattern recognition",
        "Structure break detection"
      ]
    }
  ];

  const visualizationTechniques = [
    {
      technique: "Color Coding",
      description: "Use colors strategically for better signal interpretation",
      examples: [
        { color: "bg-green-500", description: "Bullish signals" },
        { color: "bg-red-500", description: "Bearish signals" },
        { color: "bg-yellow-500", description: "Warning/attention" },
        { color: "bg-blue-500", description: "Neutral/info" }
      ],
      implementation: "color = condition ? color.green : color.red"
    },
    {
      technique: "Multiple Plot Types",
      description: "Combine different plot styles for clarity",
      examples: [
        { style: "Line", use: "Trend lines, averages" },
        { style: "Histogram", use: "Momentum, volume" },
        { style: "Area", use: "Zones, ranges" },
        { style: "Cloud", use: "Support/resistance" }
      ],
      implementation: "plot(series, style=plot.style_area)"
    },
    {
      technique: "Dynamic Labels",
      description: "Use labels for important signals and information",
      examples: [
        { type: "Signal labels", label: "BUY/SELL" },
        { type: "Zone labels", label: "Demand/Supply" },
        { type: "Info labels", label: "Strength: High" },
        { type: "Alert labels", label: "⚠️ Breakout" }
      ],
      implementation: "label.new(bar_index, price, text)"
    },
    {
      technique: "Background Highlights",
      description: "Highlight important areas and periods",
      examples: [
        { highlight: "Zone areas", purpose: "Support/resistance" },
        { highlight: "Signal periods", purpose: "Entry/exit zones" },
        { highlight: "Volatility periods", purpose: "High activity" },
        { highlight: "Trend phases", purpose: "Direction changes" }
      ],
      implementation: "bgcolor(condition ? color.new(color.green, 90) : na)"
    }
  ];

  const advancedProjects = [
    {
      project: "Smart Trend Following System",
      description: "Combines trend detection with momentum filters",
      features: [
        "Multi-timeframe trend analysis",
        "Dynamic stop loss calculation",
        "Risk-adjusted position sizing",
        "Automated rebalancing signals"
      ],
      complexity: "Advanced",
      estimatedTime: "4-6 hours"
    },
    {
      project: "Automated Zone Scanner",
      description: "Scans for high-probability supply/demand zones",
      features: [
        "Zone strength scoring",
        "Retest probability calculation",
        "Multi-timeframe confirmation",
        "Alert generation system"
      ],
      complexity: "Intermediate",
      estimatedTime: "3-5 hours"
    },
    {
      project: "Market Regime Detector",
      description: "Identifies current market conditions automatically",
      features: [
        "Trending vs ranging detection",
        "Volatility regime classification",
        "Market phase identification",
        "Strategy recommendation"
      ],
      complexity: "Advanced",
      estimatedTime: "5-7 hours"
    }
  ];

  const professionalWorkflow = [
    {
      phase: "Planning & Design",
      focus: "Strategy conceptualization and requirements",
      deliverables: [
        "Indicator specification document",
        "Algorithm flow chart",
        "Parameter list",
        "Visual design mockup"
      ],
      tools: ["Pseudo-code", "Flow diagrams", "Design sketches"]
    },
    {
      phase: "Development",
      focus: "Coding and initial implementation",
      deliverables: [
        "Working Pine Script code",
        "Basic functionality",
        "Core calculations",
        "Initial visuals"
      ],
      tools: ["TradingView IDE", "Code editor", "Debug console"]
    },
    {
      phase: "Testing & Refinement",
      focus: "Testing, debugging, and optimization",
      deliverables: [
        "Bug-free indicator",
        "Optimized parameters",
        "Performance metrics",
        "User feedback"
      ],
      tools: ["Backtesting", "Multiple symbols", "Different timeframes"]
    },
    {
      phase: "Deployment & Documentation",
      focus: "Final polish and user documentation",
      deliverables: [
        "Production-ready indicator",
        "Complete documentation",
        "User guide",
        "Update mechanism"
      ],
      tools: ["Publishing", "Documentation tools", "Version control"]
    }
  ];

  // Generate code example based on active strategy
  const getCodeExample = (strategyId) => {
    const strategy = advancedStrategies.find(s => s.id === strategyId);
    
    const codeExamples = {
      hybrid: `//@version=5
indicator("${strategy?.title}", overlay=true)

// Input parameters
fastMA = input.int(10, "Fast MA")
slowMA = input.int(30, "Slow MA")
rsiLength = input.int(14, "RSI Length")

// Core calculations
maFast = ta.sma(close, fastMA)
maSlow = ta.sma(close, slowMA)
rsiValue = ta.rsi(close, rsiLength)

// Signal generation
buySignal = ta.crossover(maFast, maSlow) and rsiValue < 70
sellSignal = ta.crossunder(maFast, maSlow) and rsiValue > 30

// Visual output
plot(maFast, color=color.blue)
plot(maSlow, color=color.red)
bgcolor(buySignal ? color.new(color.green, 90) : sellSignal ? color.new(color.red, 90) : na)`,
      
      multiTimeframe: `//@version=5
indicator("${strategy?.title}", overlay=true)

// Input parameters
htf = input.timeframe("D", "Higher TF")
ltf = input.timeframe("30", "Lower TF")

// Core calculations
htfClose = request.security(syminfo.tickerid, htf, close)
ltfClose = request.security(syminfo.tickerid, ltf, close)
ma = ta.sma(close, 20)

// Signal generation
trendAligned = htfClose > htfClose[1] and ltfClose > ltfClose[1]
entrySignal = trendAligned and ta.crossover(close, ma)

// Visual output
plot(ma, color=color.blue)
plotshape(entrySignal, style=shape.triangleup, location=location.belowbar, color=color.green, size=size.small)`,
      
      adaptive: `//@version=5
indicator("${strategy?.title}", overlay=true)

// Input parameters
volatilityPeriod = input.int(20, "Volatility Period")
adaptiveLength = input.int(20, "Base Length")

// Core calculations
atrValue = ta.atr(volatilityPeriod)
adjustedLength = math.round(adaptiveLength * (atrValue / ta.atr(volatilityPeriod)[1]))
dynamicMA = ta.sma(close, adjustedLength)

// Signal generation
signal = ta.crossover(close, dynamicMA)

// Visual output
plot(dynamicMA, color=color.blue, linewidth=2)
bgcolor(signal ? color.new(color.green, 90) : color.new(color.red, 10))`,
      
      pattern: `//@version=5
indicator("${strategy?.title}", overlay=true)

// Input parameters
patternSensitivity = input.float(1.5, "Sensitivity")
minBars = input.int(5, "Min Bars")

// Core calculations
isSwingHigh = high[1] > high[2] and high[1] > high
isSwingLow = low[1] < low[2] and low[1] < low
patternSignal = isSwingHigh or isSwingLow

// Visual output
plotshape(isSwingHigh, style=shape.triangledown, location=location.abovebar, color=color.red, size=size.small)
plotshape(isSwingLow, style=shape.triangleup, location=location.belowbar, color=color.green, size=size.small)`
    };

    return codeExamples[strategyId] || codeExamples.hybrid;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl mb-6">
            <Palette className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Advanced Indicator Strategies & Visualization
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master professional indicator development techniques and visualization best practices
          </p>
        </div>

        {/* Advanced Strategies */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Advanced Indicator Strategies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {advancedStrategies.map((strategy) => (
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
                    <h3 className="font-bold">{strategy.title}</h3>
                    <div className="text-xs opacity-80">Advanced Technique</div>
                  </div>
                </div>
                <p className={`text-sm mb-3 ${
                  activeStrategy === strategy.id ? 'text-white/90' : 'text-gray-600'
                }`}>
                  {strategy.description}
                </p>
                <div className="space-y-1">
                  {strategy.concepts.slice(0, 2).map((concept, idx) => (
                    <div key={idx} className="flex items-center text-sm">
                      <div className={`w-2 h-2 rounded-full mr-2 ${
                        activeStrategy === strategy.id ? 'bg-white' : 
                        strategy.color.includes('purple') ? 'bg-purple-500' :
                        strategy.color.includes('blue') ? 'bg-blue-500' :
                        strategy.color.includes('green') ? 'bg-green-500' : 'bg-orange-500'
                      }`}></div>
                      {concept}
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
                  advancedStrategies.find(s => s.id === activeStrategy)?.color
                } text-white mr-4`}>
                  {advancedStrategies.find(s => s.id === activeStrategy)?.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {advancedStrategies.find(s => s.id === activeStrategy)?.title}
                  </h3>
                  <p className="text-gray-600">
                    {advancedStrategies.find(s => s.id === activeStrategy)?.description}
                  </p>
                </div>
              </div>
              <div className="text-sm text-gray-500">
                Advanced Strategy
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Key Concepts</h4>
                <div className="space-y-4">
                  {advancedStrategies.find(s => s.id === activeStrategy)?.concepts.map((concept, index) => (
                    <div key={index} className="flex items-start p-4 border border-gray-200 rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold mr-3">
                        {index + 1}
                      </div>
                      <div>
                        <h5 className="font-medium text-gray-900">{concept}</h5>
                        <p className="text-sm text-gray-600 mt-1">
                          {activeStrategy === 'hybrid' && 'Combines different analysis methods for stronger signals'}
                          {activeStrategy === 'multiTimeframe' && 'Provides context from different time perspectives'}
                          {activeStrategy === 'adaptive' && 'Adjusts parameters based on current market conditions'}
                          {activeStrategy === 'pattern' && 'Automatically identifies recurring price patterns'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl">
                  <h5 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Target className="w-5 h-5 mr-2 text-purple-600" />
                    Implementation Strategy
                  </h5>
                  <p className="text-sm text-gray-600 mb-4">
                    Start by building the core logic, then add layers of sophistication. 
                    Test each component separately before combining them.
                  </p>
                  <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm rounded-lg hover:shadow-lg">
                    Download Implementation Guide
                  </button>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Code Example Structure</h4>
                <div className="bg-gray-900 rounded-xl p-6">
                  <div className="text-xs text-gray-400 mb-2">Pine Script Implementation:</div>
                  <pre className="text-gray-200 text-sm overflow-x-auto">
                    {getCodeExample(activeStrategy)}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Visualization Techniques */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Professional Visualization Techniques</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visualizationTechniques.map((technique, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white mr-3">
                    <Eye className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{technique.technique}</h3>
                </div>
                
                <p className="text-gray-600 mb-4">{technique.description}</p>
                
                <div className="mb-4">
                  <div className="text-sm font-medium text-gray-700 mb-2">Examples:</div>
                  <div className="space-y-3">
                    {technique.examples.map((example, idx) => (
                      <div key={idx} className="flex items-center">
                        {example.color && (
                          <div className={`w-6 h-6 rounded-full ${example.color} mr-3 border border-gray-300`}></div>
                        )}
                        {example.style && (
                          <div className="w-20 text-sm text-gray-500 mr-3">{example.style}:</div>
                        )}
                        {example.type && (
                          <div className="w-24 text-sm text-gray-500 mr-3">{example.type}:</div>
                        )}
                        <div className="text-sm text-gray-700">
                          {example.description || example.use || example.label || example.purpose}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-500 mb-1">Implementation:</div>
                  <div className="font-mono text-sm bg-gray-50 p-3 rounded text-blue-600">
                    {technique.implementation}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Advanced Projects */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Advanced Indicator Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {advancedProjects.map((project, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white mr-3">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{project.project}</h3>
                      <div className={`text-xs px-2 py-1 rounded-full inline-block ${
                        project.complexity === 'Advanced' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {project.complexity}
                      </div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500">{project.estimatedTime}</div>
                </div>
                
                <p className="text-gray-600 mb-4">{project.description}</p>
                
                <div className="mb-4">
                  <div className="text-sm font-medium text-gray-700 mb-2">Key Features:</div>
                  <ul className="space-y-1">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-center">
                        <div className="w-2 h-2 rounded-full bg-purple-500 mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-4 border-t border-gray-200">
                  <button className="w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg">
                    View Project Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Workflow */}
        <div className="bg-[#144443] rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-8 text-white text-center">Professional Development Workflow</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {professionalWorkflow.map((phase, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#144443] flex items-center justify-center text-white font-bold text-lg mr-3">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{phase.phase}</h4>
                    <div className="text-xs text-gray-300">{phase.focus}</div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="text-sm text-gray-300 mb-2">Deliverables:</div>
                  <ul className="space-y-1">
                    {phase.deliverables.map((item, idx) => (
                      <li key={idx} className="text-sm text-gray-300 flex items-center">
                        <div className="w-2 h-2 rounded-full bg-white mr-2"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-4 border-t border-white/20">
                  <div className="text-sm text-gray-300 mb-2">Tools Used:</div>
                  <div className="flex flex-wrap gap-2">
                    {phase.tools.map((tool, idx) => (
                      <span key={idx} className="px-2 py-1 bg-white/10 text-white text-xs rounded">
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
    </div>
  );
};

export default AdvancedIndicatorStrategies;