import React from 'react';
import { 
  Activity,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Building,
  Users,
  Globe,
  Factory,
  Shield,
  Target,
  Zap,
  BarChart3,
  PieChart,
  ArrowUpDown,
  AlertTriangle,
  Cpu,
  Clock,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon
} from 'lucide-react';

const GeopoliticalEffectsDashboard = () => {
  const marketIndicators = [
    { name: "VIX Index", value: "38.5", change: "+12.3%", status: "high", icon: <Activity className="w-5 h-5" /> },
    { name: "Gold Price", value: "$2,150", change: "+3.8%", status: "up", icon: <DollarSign className="w-5 h-5" /> },
    { name: "USD/INR", value: "83.45", change: "+0.85%", status: "up", icon: <ArrowUpDown className="w-5 h-5" /> },
    { name: "Brent Crude", value: "$86.20", change: "+5.2%", status: "high", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "FII Flows", value: "-$1.2B", change: "-8.5%", status: "down", icon: <Users className="w-5 h-5" /> },
    { name: "NIFTY 50", value: "21,850", change: "-2.3%", status: "down", icon: <BarChart3 className="w-5 h-5" /> }
  ];

  const sectorPerformance = [
    { sector: "Defense", change: "+15.2%", status: "up", color: "bg-green-100 text-green-800" },
    { sector: "Cybersecurity", change: "+12.8%", status: "up", color: "bg-green-100 text-green-800" },
    { sector: "Energy", change: "+8.5%", status: "up", color: "bg-green-100 text-green-800" },
    { sector: "Commodities", change: "+6.3%", status: "up", color: "bg-green-100 text-green-800" },
    { sector: "Aviation", change: "-18.7%", status: "down", color: "bg-red-100 text-red-800" },
    { sector: "Tourism", change: "-14.2%", status: "down", color: "bg-red-100 text-red-800" },
    { sector: "Banking", change: "-9.8%", status: "down", color: "bg-red-100 text-red-800" },
    { sector: "Consumer", change: "-7.5%", status: "down", color: "bg-red-100 text-red-800" }
  ];

  const impactMatrix = [
    { timeframe: "Immediate", effects: ["Volatility Spikes", "FII Outflows", "Currency Moves"], color: "bg-red-50 border-red-200" },
    { timeframe: "Short-term", effects: ["Sector Rotation", "Risk Sentiment", "Commodity Prices"], color: "bg-yellow-50 border-yellow-200" },
    { timeframe: "Medium-term", effects: ["Rate Hikes", "Inflation", "Earnings Impact"], color: "bg-blue-50 border-blue-200" },
    { timeframe: "Long-term", effects: ["Trade Blocs", "Economic Shifts", "Investment Cycles"], color: "bg-green-50 border-green-200" }
  ];

  const keyMechanisms = [
    {
      title: "Risk Sentiment Transmission",
      description: "Global events influence investor psychology and risk appetite",
      icon: <Globe className="w-6 h-6" />,
      impact: "90%",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Capital Flow Dynamics",
      description: "Money moves between markets based on geopolitical stability",
      icon: <Users className="w-6 h-6" />,
      impact: "85%",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Supply Chain Disruptions",
      description: "Commodity and trade route disruptions affect prices globally",
      icon: <Factory className="w-6 h-6" />,
      impact: "75%",
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Policy Multipliers",
      description: "Government responses amplify or mitigate market effects",
      icon: <Building className="w-6 h-6" />,
      impact: "70%",
      color: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-[#144443] rounded-2xl mb-6">
            <Cpu className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Geopolitical Market Impact Dashboard
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real-time analysis of how global events translate into market movements
          </p>
        </div>

        {/* Market Indicators */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Activity className="w-6 h-6 mr-2 text-blue-600" />
            Market Indicators During Geopolitical Stress
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {marketIndicators.map((indicator, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-lg ${
                    indicator.status === 'high' ? 'bg-red-100 text-red-600' :
                    indicator.status === 'up' ? 'bg-green-100 text-green-600' :
                    'bg-red-100 text-red-600'
                  }`}>
                    {indicator.icon}
                  </div>
                  <div className={`text-sm font-semibold ${
                    indicator.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {indicator.change}
                  </div>
                </div>
                <div className="text-lg font-bold text-gray-900">{indicator.value}</div>
                <div className="text-sm text-gray-500">{indicator.name}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          {/* Sector Performance */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <PieChart className="w-5 h-5 mr-2 text-green-600" />
                Sector Performance During Geopolitical Events
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {sectorPerformance.map((sector, index) => (
                  <div key={index} className={`${sector.color} rounded-xl p-4`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">{sector.sector}</span>
                      {sector.status === 'up' ? (
                        <TrendingUpIcon className="w-4 h-4" />
                      ) : (
                        <TrendingDownIcon className="w-4 h-4" />
                      )}
                    </div>
                    <div className={`text-lg font-bold ${
                      sector.status === 'up' ? 'text-green-700' : 'text-red-700'
                    }`}>
                      {sector.change}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Performance Bars */}
              <div className="mt-8">
                <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                  <span>Outperforming Sectors</span>
                  <span>Underperforming Sectors</span>
                </div>
                <div className="h-4 bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 rounded-full overflow-hidden">
                  <div className="h-full w-1/2 bg-gradient-to-r from-green-500 to-green-600"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Impact Timeline */}
          <div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg h-full">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Clock className="w-5 h-5 mr-2 text-blue-600" />
                Impact Timeline
              </h3>
              <div className="space-y-4">
                {impactMatrix.map((item, index) => (
                  <div key={index} className={`${item.color} border rounded-xl p-4`}>
                    <h4 className="font-semibold text-gray-900 mb-2">{item.timeframe}</h4>
                    <ul className="space-y-1">
                      {item.effects.map((effect, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-gray-400 mr-2"></div>
                          {effect}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Key Mechanisms */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Transmission Mechanisms</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {keyMechanisms.map((mechanism, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className={`mb-4 p-3 rounded-xl bg-gradient-to-r ${mechanism.color} w-fit`}>
                  <div className="text-white">{mechanism.icon}</div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{mechanism.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{mechanism.description}</p>
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">Market Impact</span>
                    <span className="font-bold text-gray-900">{mechanism.impact}</span>
                  </div>
                  <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full bg-gradient-to-r ${mechanism.color}`}
                      style={{ width: mechanism.impact }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strategy Dashboard */}
        <div className="bg-[#144443] rounded-2xl p-8 text-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center text-white">Trading Strategy Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="font-semibold mb-4 flex items-center text-white">
                  <Shield className="w-5 h-5 mr-2 text-yellow-400" />
                  Risk Mitigation
                </h3>
                <ul className="space-y-3 text-sm text-gray-300">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                    Increase cash positions during tensions
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                    Hedge with gold and government bonds
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                    Diversify across geopolitical regions
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                    Use options for portfolio protection
                  </li>
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="font-semibold mb-4 flex items-center text-white">
                  <Target className="w-5 h-5 mr-2 text-green-400" />
                  Opportunity Capture
                </h3>
                <ul className="space-y-3 text-sm text-gray-300">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    Defense and cybersecurity sectors
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    Commodity exporters during price spikes
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    Export-oriented companies (weak currency)
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    Oversold quality stocks post-correction
                  </li>
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="font-semibold mb-4 flex items-center text-white">
                  <AlertTriangle className="w-5 h-5 mr-2 text-red-400" />
                  Warning Signals
                </h3>
                <ul className="space-y-3 text-sm text-gray-300">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    Sudden VIX spike above 30
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    Sustained FII outflows
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    Currency depreciation  5%
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                    Oil price surge  15% in week
                  </li>
                </ul>
              </div>
            </div>

            {/* Summary Metrics */}
            <div className="mt-8 pt-8 border-t border-white/20">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">15-30%</div>
                  <div className="text-sm text-gray-300">Average volatility increase</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400">2-4 weeks</div>
                  <div className="text-sm text-gray-300">Recovery timeframe</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">40-60%</div>
                  <div className="text-sm text-gray-300">Sector correlation</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-400">5-8x</div>
                  <div className="text-sm text-gray-300">Safe haven demand</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center outer-box ">
          <button className=" theme-btn btn-style-one ">
            Access Real-time Geopolitical Analysis
          </button>
          <p className="text-gray-500 text-sm mt-4">
            Updated daily with latest geopolitical developments and market implications
          </p>
        </div>
      </div>
    </div>
  );
};

export default GeopoliticalEffectsDashboard;