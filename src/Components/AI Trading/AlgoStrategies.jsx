import React from 'react';
import { 
  User, 
  Zap, 
  BarChart3, 
  PlayCircle,
  TrendingUp,
  Settings,
  Shield,
  GitBranch,
  Target,
  DollarSign,
  Cpu,
  PieChart,
  Clock,
  Layers,
  Rocket,
  Briefcase,
  Code,
  Bot,
  ArrowRight,
  CheckCircle,
  Lightbulb,
  LineChart,
  Database,
  Cpu as CpuIcon
} from 'lucide-react';

const AlgoStrategies = () => {
  const modules = [
    {
      id: 1,
      title: "Introduction to Algo Strategies",
      icon: <PlayCircle className="w-6 h-6" />,
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      items: [
        {
          number: "01",
          title: "Know Your Instructor",
          icon: <User className="w-5 h-5" />,
          description: "Introduction to the mentor's background, expertise, and teaching approach."
        },
        {
          number: "02",
          title: "Futures & Options and Implication of Leverage",
          icon: <Zap className="w-5 h-5" />,
          description: "Understanding how leverage amplifies both gains and risks in F&O."
        },
        {
          number: "03",
          title: "Building No-Code Algo Strategy Using RSI",
          icon: <BarChart3 className="w-5 h-5" />,
          description: "Learn to create automated strategies without coding using RSI as the indicator."
        },
        {
          number: "04",
          title: "Start Learning",
          icon: <PlayCircle className="w-5 h-5" />,
          description: "Begin hands-on learning with real examples and strategy building tools."
        }
      ]
    },
    {
      id: 2,
      title: "Building & Analyzing Strategies",
      icon: <CpuIcon className="w-6 h-6" />,
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      items: [
        {
          number: "01",
          title: "Analyzing Performance",
          icon: <LineChart className="w-5 h-5" />,
          description: "Evaluate strategy outcomes using returns, drawdowns, and win/loss ratio."
        },
        {
          number: "02",
          title: "Parameters of Trading System",
          icon: <Settings className="w-5 h-5" />,
          description: "Key inputs like entry/exit rules, stoploss, risk per trade, and timeframes."
        },
        {
          number: "03",
          title: "Sharpe Ratio",
          icon: <Shield className="w-5 h-5" />,
          description: "A measure of risk-adjusted returns to compare strategy efficiency."
        },
        {
          number: "04",
          title: "Deeper Analysis of the Algo System",
          icon: <Database className="w-5 h-5" />,
          description: "In-depth review of strategy behavior across different market conditions."
        }
      ]
    },
    {
      id: 3,
      title: "Developing New Strategies & Improving Execution",
      icon: <GitBranch className="w-6 h-6" />,
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      items: [
        {
          number: "01",
          title: "Strategy Using Straddle Width",
          icon: <Target className="w-5 h-5" />,
          description: "Using option straddle range to define entry/exit or volatility-based trades."
        },
        {
          number: "02",
          title: "Short Straddle",
          icon: <DollarSign className="w-5 h-5" />,
          description: "Selling both ATM call and put expecting low volatility and range-bound market."
        },
        {
          number: "03",
          title: "Improving Strategy Execution",
          icon: <Zap className="w-5 h-5" />,
          description: "Enhancing order accuracy, timing, and reducing slippage in live markets."
        }
      ]
    },
    {
      id: 4,
      title: "Portfolio Creation Using Algos",
      icon: <PieChart className="w-6 h-6" />,
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
      items: [
        {
          number: "01",
          title: "Trading on Expiry",
          icon: <Clock className="w-5 h-5" />,
          description: "Special strategies for expiry day to capitalize on time decay and volatility crush."
        },
        {
          number: "02",
          title: "Creating a System-Based Portfolio",
          icon: <Layers className="w-5 h-5" />,
          description: "Diversifying multiple strategies to reduce risk and improve returns."
        }
      ]
    },
    {
      id: 5,
      title: "Executing Strategies Using Algos",
      icon: <Rocket className="w-6 h-6" />,
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      items: [
        {
          number: "01",
          title: "Executing Strategies",
          icon: <Bot className="w-5 h-5" />,
          description: "Deploying backtested strategies into live markets for automated execution."
        },
        {
          number: "02",
          title: "Executing Algo Options Strategy Through a Broker",
          icon: <Briefcase className="w-5 h-5" />,
          description: "Integrating with broker platforms to automate options trades."
        }
      ]
    }
  ];

  const learningJourney = [
    {
      phase: "Phase 1",
      title: "Foundation",
      description: "Understanding basics and building first strategies",
      color: "bg-blue-100 text-blue-800",
      modules: [1]
    },
    {
      phase: "Phase 2",
      title: "Analysis",
      description: "Evaluating and refining strategy performance",
      color: "bg-green-100 text-green-800",
      modules: [2]
    },
    {
      phase: "Phase 3",
      title: "Advanced Strategies",
      description: "Developing complex strategies and improving execution",
      color: "bg-purple-100 text-purple-800",
      modules: [3]
    },
    {
      phase: "Phase 4",
      title: "Portfolio Management",
      description: "Creating diversified algo portfolios",
      color: "bg-orange-100 text-orange-800",
      modules: [4]
    },
    {
      phase: "Phase 5",
      title: "Live Execution",
      description: "Deploying strategies in live markets",
      color: "bg-red-100 text-red-800",
      modules: [5]
    }
  ];

  return (
    <>
        <section className=" bg-[#f6f5ef] growth-section section-padding bg-cover bg-center bg-no-repeat relative overflow-hidden" style={{ backgroundImage: "url('/assets/images/home-3/growth-bg.jpg')" }}>
        <div className="absolute top-10 right-10 sway_Y__animation">
          <img src="/assets/images/growth-shape.png" alt="Growth Shape" className="w-32 h-32" />
        </div>

        <div className="auto-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="sec-title mb-16">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
              <div className="lg:w-7/12">
                <h6 className="text-white sub-title font-semibold text-lg mb-4 relative inline-block pl-12 wow fadeInUp">
                  <span className="triangle triangle1 absolute left-0 top-1/2 transform -translate-y-1/2 w-3 h-3 border-t-2 border-r-2 border-white rotate-45"></span>
                  <span className="triangle triangle2 absolute left-4 top-1/2 transform -translate-y-1/2 w-3 h-3 border-t-2 border-r-2 border-white rotate-45"></span>
                  Growth Rate
                </h6>
                <h2 className="text-4xl lg:text-5xl font-bold text-white wow fadeInUp" data-wow-delay=".2s">
                  Building Connections for grow Limitless Opportunities.
                </h2>
              </div>
              <div className="lg:w-3/12 wow fadeInUp" data-wow-delay=".5s">
                <a href="page-contact.html" className="theme-btn btn-style-one inline-flex items-center bg-white text-[#099696] px-8 py-4 rounded-lg font-semibold hover:bg-[#099696] hover:text-white transition-all duration-300 wow fadeInUp">
                  Lets Talk With Us
                  <span className="icon ml-2"><i className="flaticon-finance-arrow-right-svgrepo-com1-2" /></span>
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Scalable Solutions */}
            <div className="wow fadeInUp" data-wow-delay=".3s">
              <div className="growth-block text-center">
                {/* Pie Graph */}
                <div className="pie-graph mb-6">
                  <div className="graph-outer relative w-32 h-32 mx-auto">
                    <div className="absolute inset-0 rounded-full border-8 border-white border-opacity-20"></div>
                    <div className="absolute inset-0 rounded-full border-8 border-[#C8F169] border-t-transparent border-r-transparent transform -rotate-45" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}></div>
                    <div className="inner-text count-box absolute inset-0 flex items-center justify-center">
                      <span className="count-text text-2xl font-bold text-white">90%</span>
                    </div>
                  </div>
                </div>
                <div className="content-box">
                  <h4 className="title text-2xl font-bold text-white mb-4">Scalable Solutions</h4>
                  <p className="text text-gray-200">End to end fiber optic cable connectivity for stable</p>
                </div>
              </div>
            </div>

            {/* Automation Features */}
            <div className="wow fadeInUp" data-wow-delay=".5s">
              <div className="growth-block text-center">
                {/* Pie Graph */}
                <div className="pie-graph mb-6">
                  <div className="graph-outer relative w-32 h-32 mx-auto">
                    <div className="absolute inset-0 rounded-full border-8 border-white border-opacity-20"></div>
                    <div className="absolute inset-0 rounded-full border-8 border-[#C8F169] border-t-transparent border-r-transparent transform -rotate-45" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}></div>
                    <div className="inner-text count-box absolute inset-0 flex items-center justify-center">
                      <span className="count-text text-2xl font-bold text-white">95%</span>
                    </div>
                  </div>
                </div>
                <div className="content-box">
                  <h4 className="title text-2xl font-bold text-white mb-4">Automation Features</h4>
                  <p className="text text-gray-200">End to end fiber optic cable connectivity for stable</p>
                </div>
              </div>
            </div>

            {/* 24/7 Support */}
            <div className="wow fadeInUp" data-wow-delay=".7s">
              <div className="growth-block text-center">
                {/* Pie Graph */}
                <div className="pie-graph mb-6">
                  <div className="graph-outer relative w-32 h-32 mx-auto">
                    <div className="absolute inset-0 rounded-full border-8 border-white border-opacity-20"></div>
                    <div className="absolute inset-0 rounded-full border-8 border-[#C8F169] border-t-transparent border-r-transparent transform -rotate-45" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}></div>
                    <div className="inner-text count-box absolute inset-0 flex items-center justify-center">
                      <span className="count-text text-2xl font-bold text-white">75%</span>
                    </div>
                  </div>
                </div>
                <div className="content-box">
                  <h4 className="title text-2xl font-bold text-white mb-4">24/7 Support</h4>
                  <p className="text text-gray-200">End to end fiber optic cable connectivity for stable</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
   

    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-6">
            <Cpu className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Algorithmic Trading Mastery
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Complete journey from building no-code strategies to live portfolio execution
          </p>
        </div>

        {/* Learning Journey Timeline */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Learning Journey</h2>
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-1 w-full max-w-4xl bg-gradient-to-r from-blue-500 via-green-500 via-purple-500 via-orange-500 to-red-500 top-6"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {learningJourney.map((phase, index) => (
                <div key={phase.phase} className="relative">
                  <div className={`${phase.color} rounded-xl p-5 text-center shadow-md hover:shadow-lg transition-shadow`}>
                    <div className="text-sm font-semibold mb-2">{phase.phase}</div>
                    <h3 className="font-bold text-lg mb-2">{phase.title}</h3>
                    <p className="text-sm text-gray-600">{phase.description}</p>
                  </div>
                  <div className="hidden md:block absolute top-full left-1/2 transform -translate-x-1/2 mt-2">
                    <ArrowRight className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="space-y-12">
          {modules.map((module) => (
            <div key={module.id} className="scroll-mt-20" id={`module-${module.id}`}>
              <div className="mb-8">
                <div className="flex items-center space-x-4 mb-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${module.color} text-white`}>
                    {module.icon}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{module.title}</h2>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <span>Module {module.id}</span>
                      <span>•</span>
                      <span>{module.items.length} topics</span>
                    </div>
                  </div>
                </div>

                <div className={`${module.bgColor} border ${module.borderColor} rounded-2xl p-6`}>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {module.items.map((item) => (
                      <div 
                        key={item.number} 
                        className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start space-x-4">
                          <div className={`flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-r ${module.color} flex items-center justify-center`}>
                            <span className="text-white font-bold text-lg">{item.number}</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center mb-2">
                              <div className="p-1.5 mr-3 rounded-md bg-gray-100">
                                <div className="text-gray-600">
                                  {item.icon}
                                </div>
                              </div>
                              <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                            </div>
                            <p className="text-gray-600 leading-relaxed">{item.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Progress Separator */}
              {module.id < modules.length && (
                <div className="flex justify-center my-8">
                  <div className="w-16 h-1 bg-gradient-to-r from-gray-300 to-gray-100 rounded-full"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Key Features */}
        <div className="mt-16 bg-[#144443] rounded-xl shadow-xl p-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-8 text-center">Key Learning Outcomes</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
                <div className="flex items-center mb-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                  <div className="text-white font-semibold">Practical Skills</div>
                </div>
                <p className="text-gray-300 text-sm">
                  Build and deploy real algorithmic trading strategies without coding expertise
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
                <div className="flex items-center mb-3">
                  <Lightbulb className="w-5 h-5 text-yellow-400 mr-3" />
                  <div className="text-white font-semibold">Risk Management</div>
                </div>
                <p className="text-gray-300 text-sm">
                  Master leverage implications and portfolio diversification techniques
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
                <div className="flex items-center mb-3">
                  <TrendingUp className="w-5 h-5 text-blue-400 mr-3" />
                  <div className="text-white font-semibold">Live Execution</div>
                </div>
                <p className="text-gray-300 text-sm">
                  Integrate strategies with broker platforms for automated trading
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Course Stats */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Course Overview</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{modules.length}</div>
              <div className="text-sm text-gray-600">Comprehensive Modules</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{modules.reduce((acc, mod) => acc + mod.items.length, 0)}</div>
              <div className="text-sm text-gray-600">Learning Topics</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">5</div>
              <div className="text-sm text-gray-600">Learning Phases</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600">15+</div>
              <div className="text-sm text-gray-600">Trading Strategies</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default AlgoStrategies;