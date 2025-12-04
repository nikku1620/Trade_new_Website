import React from 'react';
import { CheckCircle, TrendingUp, Shield, BarChart2, DollarSign, Target } from 'lucide-react';
const OptionsFoundation = () => {

    const sections = [
    {
      title: "Why to Trade Options",
      icon: <TrendingUp className="w-6 h-6" />,
      description: "Options offer strategic flexibility, hedging, and leverage in volatile or range-bound markets.",
      points: [
        "Strategic flexibility in various market conditions",
        "Effective hedging against portfolio risks",
        "Leverage with controlled risk exposure",
        "Profit potential in both bullish and bearish markets"
      ]
    },
    {
      title: "Benefits of Trading Options",
      icon: <CheckCircle className="w-6 h-6" />,
      description: "Lower capital requirement, risk-defined strategies, and profit in any market condition.",
      features: [
        {
          title: "Lower Capital Requirement",
          description: "Control more shares with less capital compared to direct stock ownership"
        },
        {
          title: "Risk-Defined Strategies",
          description: "Know your maximum risk before entering any trade"
        },
        {
          title: "Profit in Any Market",
          description: "Generate returns in bullish, bearish, or sideways markets"
        },
        {
          title: "Portfolio Protection",
          description: "Use options as insurance for your existing positions"
        }
      ]
    },
    {
      title: "Risk Correlations",
      icon: <Shield className="w-6 h-6" />,
      description: "Understanding how risk changes with volatility, time decay, and market movement.",
      risks: [
        {
          factor: "Volatility (Vega)",
          impact: "Higher volatility increases option premiums",
          relation: "Direct correlation"
        },
        {
          factor: "Time Decay (Theta)",
          impact: "Options lose value as expiration approaches",
          relation: "Negative correlation"
        },
        {
          factor: "Price Movement (Delta)",
          impact: "Option price changes with underlying asset price",
          relation: "Dynamic correlation"
        },
        {
          factor: "Interest Rates (Rho)",
          impact: "Affects option pricing through cost of carry",
          relation: "Moderate correlation"
        }
      ]
    },
    {
      title: "Intrinsic Value / Time Value",
      icon: <DollarSign className="w-6 h-6" />,
      description: "Intrinsic value is real profit; time value is premium paid for potential.",
      concepts: [
        {
          term: "Intrinsic Value",
          definition: "The real, tangible value of an option if exercised immediately",
          example: "For call option: Current Stock Price - Strike Price",
          color: "bg-green-50 border-green-200"
        },
        {
          term: "Time Value",
          definition: "The premium paid for the potential of future price movement",
          example: "Total Premium - Intrinsic Value",
          color: "bg-blue-50 border-blue-200"
        },
        {
          term: "Total Premium",
          definition: "The complete price of an option contract",
          formula: "Intrinsic Value + Time Value",
          color: "bg-purple-50 border-purple-200"
        }
      ]
    },
    {
      title: "Breakeven",
      icon: <Target className="w-6 h-6" />,
      description: "The price at which the option strategy starts to make profit after accounting for premium.",
      calculations: [
        {
          strategy: "Long Call",
          formula: "Strike Price + Premium Paid",
          example: "Strike: $50, Premium: $2 → Breakeven: $52"
        },
        {
          strategy: "Long Put",
          formula: "Strike Price - Premium Paid",
          example: "Strike: $50, Premium: $2 → Breakeven: $48"
        },
        {
          strategy: "Covered Call",
          formula: "Stock Purchase Price - Premium Received",
          example: "Stock: $55, Premium: $3 → Breakeven: $52"
        },
        {
          strategy: "Credit Spread",
          formula: "Varies by strategy (Net credit received adjusts breakeven)",
          example: "Bull Put Spread: Lower Strike - Net Credit"
        }
      ]
    }
  ];
    return (
        <section className="about-section fix section-padding">
            <div className="auto-container">
                <div className="row g-4">
                    {/* Left Column - Images */}
                    <div class="col-lg-6">
                        <div className="image-column-3">
                            <div className="inner-column">

                                {/* First Image */}
                                <div
                                    className="image1 overlay-anim fadeInUp"
                                    style={{ animationDelay: '0.3s' }}
                                >
                                    <img
                                        src="/assets/images/home-3/about/about-01.jpg"
                                        alt="About"

                                    />
                                </div>

                                {/* Floating Info */}
                                <div className="info float-bob-x">
                                    <img
                                        src="/assets/images/home-3/about/about-info.png"
                                        alt="Info"

                                    />
                                </div>

                                {/* Second Image */}
                                <div
                                    className="image2 fadeInUp"
                                    style={{ animationDelay: '0.5s' }}
                                >
                                    <img
                                        src="/assets/images/home-3/about/about-02.jpg"
                                        alt="About"

                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-6">
                        {/* Right Column - Content */}
                        <div className="about-content-3">

                            {/* Section Title */}
                            <div className="sec-title mb-0">
                                <h2 className="wow fadeInUp" data-wow-delay=".2s">  Options Trading Foundations & Strategies</h2>
                            </div>

                            {/* Description */}
                            <p className="about-text wow fadeInUp" data-wow-delay=".4s">
                               A complete guide to Options Trading fundamentals, risk management, and market mechanics — covering Greeks, volatility, strike selection, and high-probability strategies.
                        </p>

                            {/* About Blocks */}
                            <div className="space-y-6">

                                {/* Block 1 */}
                                <div
                                    className="about-block fadeInUp"
                                    style={{ animationDelay: '0.6s' }}
                                >
                                    <div className="inner-box">
                                        <div className="icon">
                                            <i className="flaticon-finance-creativity-1-1"></i>
                                        </div>
                                        <div className="content">
                                            <h4 className="title">
                                               Understand Options From the Core — Price, Volatility, Greeks, Risk, and Strategy Selection Made Simple.
                                            </h4>
                                            <p className="text">
                                               Understand Options From the Core — Price, Volatility, Greeks, Risk, and Strategy Selection Made Simple.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Block 2 */}
                                <div
                                    className="about-block fadeInUp"
                                    style={{ animationDelay: '0.8s' }}
                                >
                                    <div className="inner-box">
                                        <div className="icon">
                                            <i className="flaticon-finance-edit-tools-1"></i>
                                        </div>
                                        <div className="content">
                                            <h4 className="title">
                                               Trade With Confidence — Choose the Right Strikes, Build Winning Strategies, and Control Risk Like a Pro.
                                            </h4>
                                            <p className="text">
                                                Buying vs Selling, When to Buy/Sell, Single &amp; Multi-Leg Strategies, Non-Directional Plays, BFF, Expiry Selection
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Progress Bar */}
                            <div
                                className="skill-feature fadeInUp"
                                style={{ animationDelay: '1s' }}
                            >
                                <h3 className="box-title">
                                    Success
                                </h3>
                                <div className="progress">
                                    <div
                                        className="progress-bar"
                                        style={{ width: '88%' }}
                                    >
                                        <div className="progress-value">
                                            <span className="counter-number2">88</span>%
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Info */}
                            <div className="info mt-50 fadeInUp">

                                {/* Button */}
                                <a
                                    href="/Contactus"
                                    className="theme-btn btn-style-one fadeInUp"
                                    style={{ animationDelay: '0.5s' }}
                                >
                                    <span>Lets Talk With Us</span>
                                    <span className="icon">
                                        <i className="flaticon-finance-arrow-right-svgrepo-com1-2"></i>
                                    </span>
                                </a>

                        
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 wow fadeInUp">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Options Trading Foundation
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master the fundamental concepts of options trading to build a solid foundation for successful market participation
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 wow fadeInUp">
          {sections.map((section, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Section Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    {section.icon}
                  </div>
                  <h2 className="text-2xl font-bold text-white">{section.title}</h2>
                </div>
                <p className="text-blue-100 mt-3">{section.description}</p>
              </div>

              {/* Section Content */}
              <div className="p-6">
                {/* Why to Trade Options */}
                {section.points && (
                  <div className="space-y-4">
                    {section.points.map((point, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        </div>
                        <p className="text-gray-700">{point}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Benefits of Trading Options */}
                {section.features && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {section.features.map((feature, idx) => (
                      <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                        <p className="text-sm text-gray-600">{feature.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Risk Correlations */}
                {section.risks && (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Risk Factor
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Impact
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Correlation
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {section.risks.map((risk, idx) => (
                          <tr key={idx} className="hover:bg-gray-50">
                            <td className="px-4 py-3 font-medium text-gray-900">
                              {risk.factor}
                            </td>
                            <td className="px-4 py-3 text-gray-600">
                              {risk.impact}
                            </td>
                            <td className="px-4 py-3">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                risk.relation.includes('Direct') 
                                  ? 'bg-green-100 text-green-800'
                                  : risk.relation.includes('Negative')
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {risk.relation}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Intrinsic Value / Time Value */}
                {section.concepts && (
                  <div className="space-y-4">
                    {section.concepts.map((concept, idx) => (
                      <div 
                        key={idx} 
                        className={`p-4 rounded-lg border ${concept.color}`}
                      >
                        <h4 className="font-bold text-gray-900 mb-2">{concept.term}</h4>
                        <p className="text-gray-700 mb-2">{concept.definition}</p>
                        {concept.example && (
                          <div className="bg-white p-3 rounded border">
                            <p className="text-sm font-mono text-gray-600">{concept.example}</p>
                          </div>
                        )}
                        {concept.formula && (
                          <div className="mt-2">
                            <span className="text-sm font-semibold text-gray-500">Formula: </span>
                            <code className="text-sm bg-gray-800 text-white px-2 py-1 rounded">
                              {concept.formula}
                            </code>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Breakeven */}
                {section.calculations && (
                  <div className="space-y-4">
                    {section.calculations.map((calc, idx) => (
                      <div key={idx} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-semibold text-gray-900">{calc.strategy}</h4>
                          <span className="text-xs font-medium bg-blue-100 text-blue-800 px-2 py-1 rounded">
                            Breakeven Formula
                          </span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-500">Formula:</span>
                            <code className="text-sm font-mono bg-gray-100 px-2 py-1 rounded">
                              {calc.formula}
                            </code>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-500">Example:</span>
                            <span className="text-sm font-medium text-gray-700">{calc.example}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

           
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <div className="mt-12 bg-gradient-to-r from-gray-900 to-black rounded-2xl shadow-xl p-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="md:w-2/3 mb-6 md:mb-0">
                <h3 className="text-2xl font-bold text-white mb-3">
                  Ready to Master Options Trading?
                </h3>
                <p className="text-gray-300">
                  Understanding these foundational concepts is crucial for developing effective options trading strategies. 
                  Each element builds upon the others to create a comprehensive trading approach.
                </p>
              </div>
              <div className="flex space-x-4">
                <button className="px-6 py-3 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200">
                  Download PDF Guide
                </button>
                <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200">
                  Start Learning Module
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Tips */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Takeaways</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="font-medium text-gray-900">Risk Management</span>
              </div>
              <p className="text-sm text-gray-600">
                Options allow precise risk definition before entering any trade
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="font-medium text-gray-900">Flexibility</span>
              </div>
              <p className="text-sm text-gray-600">
                Multiple strategies for different market conditions and objectives
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="font-medium text-gray-900">Cost Efficiency</span>
              </div>
              <p className="text-sm text-gray-600">
                Control significant market exposure with limited capital
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
        </section>
    );
};

export default OptionsFoundation;