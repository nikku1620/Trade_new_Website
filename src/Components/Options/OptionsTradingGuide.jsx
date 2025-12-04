import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Activity, 
  Scale, 
  Shield,
  AlertTriangle,
  Zap,
  Clock,
  BarChart3,
  Calculator,
  ArrowUpCircle,
  ArrowDownCircle,
  DollarSign,
  Percent,
  Calendar,
  Info,
  ChevronDown,
  ChevronUp,
  Layers,
  GitMerge,
  Wind,
  GitBranch,
  Shield as ShieldIcon,
  Zap as ZapIcon,
  MinusCircle,
  PlusCircle,
  MoveHorizontal
} from 'lucide-react';

const OptionsTradingGuide = () => {
  const [expandedSection, setExpandedSection] = useState(null);

  const sections = [
    {
      id: 'moneyness',
      title: 'Moneyness (ITM / ATM / OTM)',
      icon: <Target className="w-6 h-6" />,
      description: 'Classifies options based on strike price relative to current stock price.',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-green-800 text-lg">ITM</span>
                <span className="text-xs font-semibold bg-green-600 text-white px-2 py-1 rounded-full">In the Money</span>
              </div>
              <p className="text-sm text-green-700 mb-3">Option has intrinsic value</p>
              <div className="space-y-2">
                <div className="text-xs">
                  <span className="font-medium">Call:</span> Stock Price {'>'} Strike Price
                </div>
                <div className="text-xs">
                  <span className="font-medium">Put:</span> Stock Price {'<'} Strike Price
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border border-yellow-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-yellow-800 text-lg">ATM</span>
                <span className="text-xs font-semibold bg-yellow-600 text-white px-2 py-1 rounded-full">At the Money</span>
              </div>
              <p className="text-sm text-yellow-700 mb-3">Strike price equals stock price</p>
              <div className="space-y-2">
                <div className="text-xs">
                  <span className="font-medium">Call/Put:</span> Stock Price = Strike Price
                </div>
                <div className="text-xs font-medium">Maximum time value</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-red-800 text-lg">OTM</span>
                <span className="text-xs font-semibold bg-red-600 text-white px-2 py-1 rounded-full">Out of the Money</span>
              </div>
              <p className="text-sm text-red-700 mb-3">Option has only time value</p>
              <div className="space-y-2">
                <div className="text-xs">
                  <span className="font-medium">Call:</span> Stock Price {'<'} Strike Price
                </div>
                <div className="text-xs">
                  <span className="font-medium">Put:</span> Stock Price {'>'} Strike Price
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-800 mb-2">Key Characteristics</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 mr-2"></div>
                <span>ITM options have higher deltas (closer to 1 or -1)</span>
              </li>
              <li className="flex items-start">
                <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-1.5 mr-2"></div>
                <span>ATM options have highest time value and gamma</span>
              </li>
              <li className="flex items-start">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 mr-2"></div>
                <span>OTM options are cheaper but have lower probability of profit</span>
              </li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 'open-interest',
      title: 'Open Interest',
      icon: <Activity className="w-6 h-6" />,
      description: 'Indicates market activity and liquidity in a particular strike and expiry.',
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-5">
            <h4 className="font-semibold text-gray-800 mb-3">What Open Interest Tells Us</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium text-sm">Increasing OI</span>
                </div>
                <p className="text-sm text-gray-600">New positions are being opened</p>
              </div>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="font-medium text-sm">Decreasing OI</span>
                </div>
                <p className="text-sm text-gray-600">Positions are being closed</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h5 className="font-semibold text-gray-800 mb-2">High Open Interest</h5>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• High liquidity</li>
                <li>• Tight bid-ask spreads</li>
                <li>• Market consensus area</li>
                <li>• Support/resistance levels</li>
              </ul>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h5 className="font-semibold text-gray-800 mb-2">Low Open Interest</h5>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Low liquidity</li>
                <li>• Wide bid-ask spreads</li>
                <li>• Higher slippage risk</li>
                <li>• Harder to enter/exit</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'buying-vs-selling',
      title: 'Options Buying vs Options Selling',
      icon: <Scale className="w-6 h-6" />,
      description: 'Understanding the fundamental differences between long and short options positions.',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Buying Options */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-bold text-green-800">Buying Options</h4>
                <ArrowUpCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="space-y-4">
                <div className="p-3 bg-white/50 rounded-lg">
                  <div className="font-semibold text-sm text-gray-800 mb-1">Risk Profile</div>
                  <div className="text-xs font-bold bg-green-100 text-green-800 px-2 py-1 rounded-full inline-block">
                    Limited Risk
                  </div>
                </div>
                <div className="p-3 bg-white/50 rounded-lg">
                  <div className="font-semibold text-sm text-gray-800 mb-1">Reward Potential</div>
                  <div className="text-xs font-bold bg-green-100 text-green-800 px-2 py-1 rounded-full inline-block">
                    Unlimited
                  </div>
                </div>
                <div className="p-3 bg-white/50 rounded-lg">
                  <div className="font-semibold text-sm text-gray-800 mb-1">Time Decay Effect</div>
                  <div className="text-xs font-bold bg-red-100 text-red-800 px-2 py-1 rounded-full inline-block">
                    Hurts Position
                  </div>
                </div>
                <div className="p-3 bg-white/50 rounded-lg">
                  <div className="font-semibold text-sm text-gray-800 mb-1">Probability of Profit</div>
                  <div className="text-xs">Typically lower (30-40%)</div>
                </div>
              </div>
            </div>

            {/* Selling Options */}
            <div className="bg-gradient-to-br from-red-50 to-pink-50 border border-red-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-bold text-red-800">Selling Options</h4>
                <ArrowDownCircle className="w-5 h-5 text-red-600" />
              </div>
              <div className="space-y-4">
                <div className="p-3 bg-white/50 rounded-lg">
                  <div className="font-semibold text-sm text-gray-800 mb-1">Risk Profile</div>
                  <div className="text-xs font-bold bg-red-100 text-red-800 px-2 py-1 rounded-full inline-block">
                    Higher Risk
                  </div>
                </div>
                <div className="p-3 bg-white/50 rounded-lg">
                  <div className="font-semibold text-sm text-gray-800 mb-1">Reward Potential</div>
                  <div className="text-xs font-bold bg-red-100 text-red-800 px-2 py-1 rounded-full inline-block">
                    Limited to Premium
                  </div>
                </div>
                <div className="p-3 bg-white/50 rounded-lg">
                  <div className="font-semibold text-sm text-gray-800 mb-1">Time Decay Effect</div>
                  <div className="text-xs font-bold bg-green-100 text-green-800 px-2 py-1 rounded-full inline-block">
                    Helps Position
                  </div>
                </div>
                <div className="p-3 bg-white/50 rounded-lg">
                  <div className="font-semibold text-sm text-gray-800 mb-1">Probability of Profit</div>
                  <div className="text-xs">Typically higher (60-70%)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Aspect</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Buying</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Selling</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-900">Capital Requirement</td>
                  <td className="px-4 py-3 text-green-700">Premium paid</td>
                  <td className="px-4 py-3 text-red-700">Margin required</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-900">Max Profit</td>
                  <td className="px-4 py-3 text-green-700">Unlimited</td>
                  <td className="px-4 py-3 text-red-700">Limited to premium</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-900">Max Loss</td>
                  <td className="px-4 py-3 text-green-700">Limited to premium</td>
                  <td className="px-4 py-3 text-red-700">Unlimited (calls) or Large (puts)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-900">Time Decay</td>
                  <td className="px-4 py-3 text-red-700">Negative</td>
                  <td className="px-4 py-3 text-green-700">Positive</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )
    },
    {
      id: 'options-writing',
      title: 'Importance of Options Writing',
      icon: <Zap className="w-6 h-6" />,
      description: 'Writers (sellers) have statistical edge due to time decay.',
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-purple-50 to-violet-50 border border-purple-200 rounded-xl p-5">
            <h4 className="font-semibold text-gray-800 mb-3">Statistical Advantage</h4>
            <div className="flex items-center justify-center mb-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-700">70-80%</div>
                <div className="text-sm text-gray-600">of options expire worthless</div>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              This statistical edge gives options sellers a probability advantage. Time decay (theta) works in their favor,
              eroding option value as expiration approaches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h5 className="font-semibold text-gray-800 mb-2 flex items-center">
                <TrendingUp className="w-4 h-4 mr-2 text-green-600" />
                Advantages
              </h5>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Time decay works for you</li>
                <li>• Receive premium upfront</li>
                <li>• Higher probability of profit</li>
                <li>• Can profit in sideways markets</li>
              </ul>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h5 className="font-semibold text-gray-800 mb-2 flex items-center">
                <AlertTriangle className="w-4 h-4 mr-2 text-yellow-600" />
                Considerations
              </h5>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Margin requirements</li>
                <li>• Assignment risk</li>
                <li>• Need risk management</li>
                <li>• Higher capital required</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'risk-writing',
      title: 'Risk Factor of Options Writing',
      icon: <AlertTriangle className="w-6 h-6" />,
      description: 'Limited reward but potentially unlimited loss if unhedged.',
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl p-5">
            <h4 className="font-semibold text-gray-800 mb-3">Critical Risks to Manage</h4>
            <div className="space-y-4">
              <div className="p-3 bg-white/50 rounded-lg">
                <div className="font-semibold text-red-700 mb-1">Naked Calls</div>
                <p className="text-sm text-gray-600">Unlimited loss potential as stock price rises</p>
              </div>
              <div className="p-3 bg-white/50 rounded-lg">
                <div className="font-semibold text-red-700 mb-1">Naked Puts</div>
                <p className="text-sm text-gray-600">Large loss potential (stock price to zero)</p>
              </div>
              <div className="p-3 bg-white/50 rounded-lg">
                <div className="font-semibold text-red-700 mb-1">Gap Risk</div>
                <p className="text-sm text-gray-600">Price gaps over weekends/events bypassing stops</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h5 className="font-semibold text-gray-800 mb-3">Risk Management Strategies</h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3 bg-white rounded border">
                <div className="font-medium text-sm mb-1">Define Risk</div>
                <div className="text-xs text-gray-600">Use defined-risk spreads</div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="font-medium text-sm mb-1">Position Size</div>
                <div className="text-xs text-gray-600">Limit % of portfolio at risk</div>
              </div>
              <div className="p-3 bg-white rounded border">
                <div className="font-medium text-sm mb-1">Diversify</div>
                <div className="text-xs text-gray-600">Across strikes, expiries, underlyings</div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'when-to-trade',
      title: 'When to Buy vs When to Sell',
      icon: <Clock className="w-6 h-6" />,
      description: 'Strategic timing based on market conditions and volatility.',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-green-50 to-teal-50 border border-green-200 rounded-xl p-5">
              <h4 className="text-lg font-bold text-green-800 mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" />
                When to BUY Options
              </h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                  <span className="text-sm">Low implied volatility (IV rank {'<'} 30)</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                  <span className="text-sm">Expected breakout or big move</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                  <span className="text-sm">High conviction directional trade</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                  <span className="text-sm">Earnings or major news events</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                  <span className="text-sm">Limited risk tolerance</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-amber-50 border border-yellow-200 rounded-xl p-5">
              <h4 className="text-lg font-bold text-yellow-800 mb-4 flex items-center">
                <TrendingDown className="w-5 h-5 mr-2" />
                When to SELL Options
              </h4>
              <div className="space-y-3">
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-1.5"></div>
                  <span className="text-sm">High implied volatility (IV rank {'>'} 70)</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-1.5"></div>
                  <span className="text-sm">Range-bound or sideways markets</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-1.5"></div>
                  <span className="text-sm">Time decay acceleration (last 30 days)</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-1.5"></div>
                  <span className="text-sm">Income generation objective</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-1.5"></div>
                  <span className="text-sm">Hedged or defined-risk strategies</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'implied-volatility',
      title: 'Implied Volatility - The Game Changer',
      icon: <BarChart3 className="w-6 h-6" />,
      description: 'IV determines premium pricing and helps decide strategy direction.',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-5">
              <h4 className="font-semibold text-blue-800 mb-3">Low IV Environment</h4>
              <div className="space-y-3">
                <div className="p-3 bg-white/50 rounded-lg">
                  <div className="font-medium text-sm text-gray-800">Option Premiums</div>
                  <div className="text-xs text-green-600 font-semibold">Cheap/Undervalued</div>
                </div>
                <div className="p-3 bg-white/50 rounded-lg">
                  <div className="font-medium text-sm text-gray-800">Recommended Strategy</div>
                  <div className="text-xs font-semibold">Buy options</div>
                </div>
                <div className="p-3 bg-white/50 rounded-lg">
                  <div className="font-medium text-sm text-gray-800">Market Expectation</div>
                  <div className="text-xs">Low future volatility</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-5">
              <h4 className="font-semibold text-purple-800 mb-3">High IV Environment</h4>
              <div className="space-y-3">
                <div className="p-3 bg-white/50 rounded-lg">
                  <div className="font-medium text-sm text-gray-800">Option Premiums</div>
                  <div className="text-xs text-red-600 font-semibold">Expensive/Overvalued</div>
                </div>
                <div className="p-3 bg-white/50 rounded-lg">
                  <div className="font-medium text-sm text-gray-800">Recommended Strategy</div>
                  <div className="text-xs font-semibold">Sell options</div>
                </div>
                <div className="p-3 bg-white/50 rounded-lg">
                  <div className="font-medium text-sm text-gray-800">Market Expectation</div>
                  <div className="text-xs">High future volatility</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h5 className="font-semibold text-gray-800 mb-2">IV Percentile/Rank</h5>
            <div className="space-y-2 text-sm text-gray-600">
              <p>IV Percentile tells you where current IV stands relative to the past year:</p>
              <ul className="space-y-1 ml-4">
                <li>• IV Rank {'<'} 30: Historically low volatility - Consider buying</li>
                <li>• IV Rank 30-70: Average volatility - Neutral strategies</li>
                <li>• IV Rank {'>'} 70: Historically high volatility - Consider selling</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'greeks',
      title: 'The Greeks',
      icon: <Calculator className="w-6 h-6" />,
      description: 'Measures of option price sensitivity to various factors.',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-4 text-center">
              <div className="font-mono font-bold text-blue-800 text-xl mb-2">Δ Delta</div>
              <div className="text-xs font-semibold text-gray-700">Price Sensitivity</div>
              <div className="text-xs text-gray-600 mt-1">Move in option price for $1 move in stock</div>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-lg p-4 text-center">
              <div className="font-mono font-bold text-red-800 text-xl mb-2">Θ Theta</div>
              <div className="text-xs font-semibold text-gray-700">Time Decay</div>
              <div className="text-xs text-gray-600 mt-1">Option price loss per day</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-4 text-center">
              <div className="font-mono font-bold text-purple-800 text-xl mb-2">ν Vega</div>
              <div className="text-xs font-semibold text-gray-700">Volatility Risk</div>
              <div className="text-xs text-gray-600 mt-1">Change for 1% IV change</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg p-4 text-center">
              <div className="font-mono font-bold text-green-800 text-xl mb-2">Γ Gamma</div>
              <div className="text-xs font-semibold text-gray-700">Delta Acceleration</div>
              <div className="text-xs text-gray-600 mt-1">Change in Delta for $1 move</div>
            </div>
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border border-yellow-200 rounded-lg p-4 text-center">
              <div className="font-mono font-bold text-yellow-800 text-xl mb-2">ρ Rho</div>
              <div className="text-xs font-semibold text-gray-700">Interest Rate Effect</div>
              <div className="text-xs text-gray-600 mt-1">Change for 1% rate change</div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Greek</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Range</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Max Value</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Effect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-4 py-3 font-mono font-bold text-blue-700">Delta</td>
                  <td className="px-4 py-3">Calls: 0 to 1<br/>Puts: -1 to 0</td>
                  <td className="px-4 py-3">ATM: ~0.5</td>
                  <td className="px-4 py-3">Directional exposure</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono font-bold text-red-700">Theta</td>
                  <td className="px-4 py-3">Negative for buyers<br/>Positive for sellers</td>
                  <td className="px-4 py-3">ATM options</td>
                  <td className="px-4 py-3">Time decay impact</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono font-bold text-purple-700">Vega</td>
                  <td className="px-4 py-3">Always positive<br/>(long volatility)</td>
                  <td className="px-4 py-3">ATM long-dated</td>
                  <td className="px-4 py-3">Volatility exposure</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono font-bold text-green-700">Gamma</td>
                  <td className="px-4 py-3">Always positive<br/>for long options</td>
                  <td className="px-4 py-3">ATM near expiry</td>
                  <td className="px-4 py-3">Delta acceleration</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono font-bold text-yellow-700">Rho</td>
                  <td className="px-4 py-3">Positive for calls<br/>Negative for puts</td>
                  <td className="px-4 py-3">Long-dated ITM</td>
                  <td className="px-4 py-3">Interest rate effect</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )
    },
    {
      id: 'selection-parameters',
      title: 'Options Selection Parameters',
      icon: <Target className="w-6 h-6" />,
      description: 'How to choose right strike & expiry based on multiple factors.',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h5 className="font-semibold text-gray-800 mb-3 flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  Expiry Selection
                </h5>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Short-term (0-30 days)</span>
                    <span className="font-medium">Fast time decay</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Medium-term (30-90 days)</span>
                    <span className="font-medium">Balance of time & premium</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Long-term (90+ days)</span>
                    <span className="font-medium">Slow time decay, higher premium</span>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h5 className="font-semibold text-gray-800 mb-3">Volatility Consideration</h5>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• High IV: Shorter expiries, farther OTM</li>
                  <li>• Low IV: Longer expiries, closer to ATM</li>
                  <li>• Earnings/Events: Trade around event dates</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h5 className="font-semibold text-gray-800 mb-3">Strike Selection Factors</h5>
                <div className="space-y-3">
                  <div>
                    <div className="text-sm font-medium text-gray-700">Probability of Profit</div>
                    <div className="text-xs text-gray-600">Higher for farther OTM strikes</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-700">Risk/Reward Ratio</div>
                    <div className="text-xs text-gray-600">Adjust based on strike distance</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-700">Breakeven Points</div>
                    <div className="text-xs text-gray-600">Calculate before entry</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-700">Delta Targeting</div>
                    <div className="text-xs text-gray-600">Choose delta based on conviction</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-lg p-4">
            <h5 className="font-semibold text-gray-800 mb-2">Selection Framework</h5>
            <div className="text-sm text-gray-600 space-y-2">
              <p>1. Define trade objective (direction, income, hedge)</p>
              <p>2. Analyze current volatility (IV rank/percentile)</p>
              <p>3. Choose expiry based on time horizon and volatility</p>
              <p>4. Select strike based on moneyness and probability</p>
              <p>5. Calculate risk/reward and breakeven points</p>
              <p>6. Check liquidity (open interest & volume)</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'single-leg-strategies',
      title: 'Single Leg Strategies',
      icon: <Activity className="w-6 h-6" />,
      description: 'Basic option strategies using single positions.',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h5 className="font-bold text-green-800">Long Call</h5>
                <ArrowUpCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="space-y-2 text-sm">
                <div className="font-medium">Type: <span className="text-green-700">Debit</span></div>
                <div className="font-medium">Direction: <span className="text-green-700">Bullish</span></div>
                <div className="font-medium">Risk: <span className="text-green-700">Limited</span></div>
                <div className="text-xs text-gray-600 mt-2">Bullish bet with limited risk and unlimited profit potential</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-rose-50 border border-red-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h5 className="font-bold text-red-800">Long Put</h5>
                <ArrowDownCircle className="w-5 h-5 text-red-600" />
              </div>
              <div className="space-y-2 text-sm">
                <div className="font-medium">Type: <span className="text-red-700">Debit</span></div>
                <div className="font-medium">Direction: <span className="text-red-700">Bearish</span></div>
                <div className="font-medium">Risk: <span className="text-red-700">Limited</span></div>
                <div className="text-xs text-gray-600 mt-2">Bearish bet with limited risk and high upside</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-amber-50 border border-yellow-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h5 className="font-bold text-yellow-800">Short Call</h5>
                <ArrowDownCircle className="w-5 h-5 text-yellow-600" />
              </div>
              <div className="space-y-2 text-sm">
                <div className="font-medium">Type: <span className="text-yellow-700">Credit</span></div>
                <div className="font-medium">Direction: <span className="text-yellow-700">Bearish</span></div>
                <div className="font-medium">Risk: <span className="text-yellow-700">High if naked</span></div>
                <div className="text-xs text-gray-600 mt-2">Bearish strategy with limited profit and high risk if naked</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h5 className="font-bold text-blue-800">Short Put</h5>
                <ArrowUpCircle className="w-5 h-5 text-blue-600" />
              </div>
              <div className="space-y-2 text-sm">
                <div className="font-medium">Type: <span className="text-blue-700">Credit</span></div>
                <div className="font-medium">Direction: <span className="text-blue-700">Bullish</span></div>
                <div className="font-medium">Risk: <span className="text-blue-700">Limited profit, risk of assignment</span></div>
                <div className="text-xs text-gray-600 mt-2">Bullish strategy with limited profit and risk of buying stock lower</div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'multi-leg-strategies',
      title: 'Multi-Leg Strategies',
      icon: <Layers className="w-6 h-6" />,
      description: 'Advanced strategies combining multiple option positions for defined risk/reward.',
      content: (
        <div className="space-y-8">
          {/* Bullish Spreads */}
          <div>
            <h4 className="text-lg font-bold text-green-800 mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Bullish Strategies
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <h5 className="font-bold text-green-800">Bull Call Spread</h5>
                  <div className="flex space-x-1">
                    <PlusCircle className="w-4 h-4 text-green-600" />
                    <MinusCircle className="w-4 h-4 text-red-600" />
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="font-medium">Type: <span className="text-green-700">Debit</span></div>
                  <div className="font-medium">Structure: Buy lower strike call, sell higher strike call</div>
                  <div className="text-xs text-gray-600 mt-2">Profit in bullish market with limited risk and defined reward</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-teal-50 border border-green-200 rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <h5 className="font-bold text-green-800">Bull Put Spread</h5>
                  <div className="flex space-x-1">
                    <MinusCircle className="w-4 h-4 text-red-600" />
                    <PlusCircle className="w-4 h-4 text-green-600" />
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="font-medium">Type: <span className="text-green-700">Credit</span></div>
                  <div className="font-medium">Structure: Sell higher strike put, buy lower strike put</div>
                  <div className="text-xs text-gray-600 mt-2">Limited profit in bullish trend with defined risk</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bearish Spreads */}
          <div>
            <h4 className="text-lg font-bold text-red-800 mb-4 flex items-center">
              <TrendingDown className="w-5 h-5 mr-2" />
              Bearish Strategies
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-red-50 to-rose-50 border border-red-200 rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <h5 className="font-bold text-red-800">Bear Put Spread</h5>
                  <div className="flex space-x-1">
                    <PlusCircle className="w-4 h-4 text-green-600" />
                    <MinusCircle className="w-4 h-4 text-red-600" />
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="font-medium">Type: <span className="text-red-700">Debit</span></div>
                  <div className="font-medium">Structure: Buy higher strike put, sell lower strike put</div>
                  <div className="text-xs text-gray-600 mt-2">Profit in downtrend with limited risk and defined reward</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-orange-50 border border-red-200 rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <h5 className="font-bold text-red-800">Bear Call Spread</h5>
                  <div className="flex space-x-1">
                    <MinusCircle className="w-4 h-4 text-red-600" />
                    <PlusCircle className="w-4 h-4 text-green-600" />
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="font-medium">Type: <span className="text-red-700">Credit</span></div>
                  <div className="font-medium">Structure: Sell lower strike call, buy higher strike call</div>
                  <div className="text-xs text-gray-600 mt-2">Gain in bearish market with limited risk and defined profit</div>
                </div>
              </div>
            </div>
          </div>
        
        </div>
      )
    },
        {
      id: ' Non-Directional Strategies',
      title: ' Non-Directional Strategies',
      icon: <MoveHorizontal className="w-6 h-6" />,
      description: 'Credit-based option strategies designed to profit from low volatility and range-bound markets.',
      content: (
        <div className="space-y-6">
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-5">
                <h5 className="font-bold text-blue-800 mb-2">Short Strangle</h5>
                <div className="space-y-2 text-sm">
                  <div className="font-medium">Type: <span className="text-blue-700">Credit</span></div>
                  <div className="text-xs">Sell OTM call and OTM put</div>
                  <div className="text-xs text-gray-600">Profit from range-bound movement</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-violet-50 border border-purple-200 rounded-xl p-5">
                <h5 className="font-bold text-purple-800 mb-2">Iron Condor</h5>
                <div className="space-y-2 text-sm">
                  <div className="font-medium">Type: <span className="text-purple-700">Credit</span></div>
                  <div className="text-xs">Combines two credit spreads</div>
                  <div className="text-xs text-gray-600">Profit from low volatility, range-bound markets</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-200 rounded-xl p-5">
                <h5 className="font-bold text-indigo-800 mb-2">Short Straddle</h5>
                <div className="space-y-2 text-sm">
                  <div className="font-medium">Type: <span className="text-indigo-700">Credit</span></div>
                  <div className="text-xs">Sell ATM call and ATM put</div>
                  <div className="text-xs text-gray-600">Profit if stock stays near strike price</div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-pink-50 to-rose-50 border border-pink-200 rounded-xl p-5">
                <h5 className="font-bold text-pink-800 mb-2">Iron Butterfly</h5>
                <div className="space-y-2 text-sm">
                  <div className="font-medium">Type: <span className="text-pink-700">Credit</span></div>
                  <div className="text-xs">Sell ATM straddle, hedge with OTM options</div>
                  <div className="text-xs text-gray-600">Profit in tight ranges, maximum premium collection</div>
                </div>
              </div>
            </div>
        </div>
      )
    },
         {
      id: 'Other Strategies',
      title: 'Other Strategies',
      icon: <ZapIcon className="w-6 h-6" />,
      description: 'A strategy to enter potential breakout trades with limited risk and low cost',
      content: (
        <div className="space-y-6">
            <div className="bg-gradient-to-br from-yellow-50 to-amber-50 border border-yellow-200 rounded-xl p-5">
              <h5 className="font-bold text-yellow-800 mb-3">BFF (Breakout for Free)</h5>
              <div className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3 bg-white/50 rounded-lg">
                    <div className="font-medium text-sm text-gray-800">Strategy Type</div>
                    <div className="text-xs text-gray-600">Directional breakout play</div>
                  </div>
                  <div className="p-3 bg-white/50 rounded-lg">
                    <div className="font-medium text-sm text-gray-800">Risk Profile</div>
                    <div className="text-xs text-gray-600">Limited risk, high reward potential</div>
                  </div>
                </div>
              </div>
            </div>
          {/* Strategy Comparison */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h5 className="font-semibold text-gray-800 mb-3">Strategy Selection Guide</h5>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Strategy</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Best For</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Max Risk</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Max Profit</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Breakeven</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-2 font-medium text-green-800">Bull Call Spread</td>
                    <td className="px-4 py-2 text-xs">Moderate bullish outlook</td>
                    <td className="px-4 py-2 text-xs">Limited (net debit)</td>
                    <td className="px-4 py-2 text-xs">Limited (spread width - debit)</td>
                    <td className="px-4 py-2 text-xs">Lower strike + debit</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-medium text-green-800">Bull Put Spread</td>
                    <td className="px-4 py-2 text-xs">Mild bullish/neutral</td>
                    <td className="px-4 py-2 text-xs">Limited (spread width - credit)</td>
                    <td className="px-4 py-2 text-xs">Limited (net credit)</td>
                    <td className="px-4 py-2 text-xs">Upper strike - credit</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-medium text-red-800">Bear Put Spread</td>
                    <td className="px-4 py-2 text-xs">Moderate bearish outlook</td>
                    <td className="px-4 py-2 text-xs">Limited (net debit)</td>
                    <td className="px-4 py-2 text-xs">Limited (spread width - debit)</td>
                    <td className="px-4 py-2 text-xs">Higher strike - debit</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-medium text-red-800">Bear Call Spread</td>
                    <td className="px-4 py-2 text-xs">Mild bearish/neutral</td>
                    <td className="px-4 py-2 text-xs">Limited (spread width - credit)</td>
                    <td className="px-4 py-2 text-xs">Limited (net credit)</td>
                    <td className="px-4 py-2 text-xs">Lower strike + credit</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-medium text-blue-800">Iron Condor</td>
                    <td className="px-4 py-2 text-xs">Low volatility, range-bound</td>
                    <td className="px-4 py-2 text-xs">Limited (spread width - credit)</td>
                    <td className="px-4 py-2 text-xs">Limited (net credit)</td>
                    <td className="px-4 py-2 text-xs">Two breakeven points</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Complete Options Trading Master Guide
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Comprehensive guide covering moneyness, Greeks, volatility analysis, single-leg, and multi-leg strategies
          </p>
        </div>

        {/* Stats Bar */}
        <div className="mb-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center">
            <div className="text-2xl font-bold text-blue-600">{sections.length}</div>
            <div className="text-sm text-gray-600">Strategy Sections</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center">
            <div className="text-2xl font-bold text-green-600">4</div>
            <div className="text-sm text-gray-600">Single-Leg Strategies</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center">
            <div className="text-2xl font-bold text-purple-600">9</div>
            <div className="text-sm text-gray-600">Multi-Leg Strategies</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 text-center">
            <div className="text-2xl font-bold text-red-600">5</div>
            <div className="text-sm text-gray-600">Greek Measures</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          {sections.map((section) => (
            <div 
              key={section.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
            >
              {/* Section Header - Always Visible */}
              <button
                onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                className="w-full p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                      {section.icon}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
                      <p className="text-gray-600 mt-1">{section.description}</p>
                    </div>
                  </div>
                  <div className="text-gray-400">
                    {expandedSection === section.id ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </div>
              </button>

              {/* Collapsible Content */}
              {expandedSection === section.id && (
                <div className="px-6 pb-6">
                  <div className="pt-4 border-t border-gray-200">
                    {section.content}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Strategy Summary */}
        <div className="mt-12 bg-gradient-to-r from-gray-900 to-black rounded-2xl shadow-xl p-8">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Trading Strategy Decision Framework
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
                <div className="flex items-center mb-3">
                  <TrendingUp className="w-5 h-5 text-green-400 mr-2" />
                  <div className="text-white font-semibold">Directional Bias</div>
                </div>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• Bullish: Debit spreads, long calls</li>
                  <li>• Bearish: Debit spreads, long puts</li>
                  <li>• Neutral: Credit spreads, iron condors</li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
                <div className="flex items-center mb-3">
                  <Activity className="w-5 h-5 text-purple-400 mr-2" />
                  <div className="text-white font-semibold">Volatility Outlook</div>
                </div>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• High IV: Sell premium, credit strategies</li>
                  <li>• Low IV: Buy premium, debit strategies</li>
                  <li>• Expected move: Straddles, strangles</li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-5">
                <div className="flex items-center mb-3">
                  <ShieldIcon className="w-5 h-5 text-yellow-400 mr-2" />
                  <div className="text-white font-semibold">Risk Management</div>
                </div>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• Define max risk before entering</li>
                  <li>• Use spreads to limit risk</li>
                  <li>• Position size appropriately</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Reference */}
        <div className="mt-8 bg-white rounded-xl shadow-md border border-gray-200 p-6">
          <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
            <Info className="w-5 h-5 mr-2 text-blue-600" />
            Strategy Quick Reference
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="text-sm font-semibold text-green-800">Bullish</div>
              <div className="text-xs text-gray-600 mt-1">Call spreads, bull put spreads</div>
            </div>
            <div className="text-center p-3 bg-red-50 rounded-lg border border-red-200">
              <div className="text-sm font-semibold text-red-800">Bearish</div>
              <div className="text-xs text-gray-600 mt-1">Put spreads, bear call spreads</div>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-sm font-semibold text-blue-800">Non-Directional</div>
              <div className="text-xs text-gray-600 mt-1">Iron condors, strangles</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg border border-purple-200">
              <div className="text-sm font-semibold text-purple-800">Volatility</div>
              <div className="text-xs text-gray-600 mt-1">Straddles, iron butterflies</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OptionsTradingGuide;