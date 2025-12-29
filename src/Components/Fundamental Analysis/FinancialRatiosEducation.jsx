import React, { useState } from 'react';
import {
  Calculator,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  PieChart,
  BarChart3,
  Shield,
  AlertTriangle,
  CheckCircle,
  BookOpen,
  GraduationCap,
  Percent,
  Scale,
  RefreshCw,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  ArrowRight,
  Filter,
  Download,
  User,
  Mail,
  Phone,
  X,
  Check
} from 'lucide-react';

const FinancialRatiosEducation = () => {
  const [activeCategory, setActiveCategory] = useState('profitability');
  const [showContactForm, setShowContactForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    occupation: '',
    purpose: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const ratioCategories = [
    {
      id: 'profitability',
      name: 'Profitability Ratios',
      description: 'Measure company ability to generate profits',
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'from-green-500 to-emerald-500',
      ratios: [
        {
          name: 'Return on Equity (ROE)',
          formula: 'Net Income ÷ Shareholders\' Equity',
          interpretation: 'How efficiently company uses equity to generate profits',
          calculation: 'If Net Income = ₹100 Cr, Equity = ₹500 Cr → ROE = 20%',
          ideal: '> 15% is good, > 20% is excellent',
          importance: 'High'
        },
        {
          name: 'Return on Assets (ROA)',
          formula: 'Net Income ÷ Total Assets',
          interpretation: 'How efficiently company uses assets to generate profits',
          calculation: 'If Net Income = ₹100 Cr, Assets = ₹2,000 Cr → ROA = 5%',
          ideal: '> 5% is generally acceptable',
          importance: 'Medium'
        },
        {
          name: 'Return on Capital Employed (ROCE)',
          formula: 'EBIT ÷ (Equity + Debt)',
          interpretation: 'Overall efficiency of capital usage',
          calculation: 'If EBIT = ₹150 Cr, Capital = ₹1,000 Cr → ROCE = 15%',
          ideal: '> 12% is good',
          importance: 'High'
        }
      ]
    },
    {
      id: 'liquidity',
      name: 'Liquidity Ratios',
      description: 'Measure company ability to meet short-term obligations',
      icon: <DollarSign className="w-5 h-5" />,
      color: 'from-blue-500 to-cyan-500',
      ratios: [
        {
          name: 'Current Ratio',
          formula: 'Current Assets ÷ Current Liabilities',
          interpretation: 'Ability to pay short-term debts with short-term assets',
          calculation: 'If CA = ₹200 Cr, CL = ₹150 Cr → Ratio = 1.33',
          ideal: '1.5 - 2.0 is healthy',
          importance: 'Medium'
        },
        {
          name: 'Quick Ratio',
          formula: '(Current Assets - Inventory) ÷ Current Liabilities',
          interpretation: 'More conservative measure excluding inventory',
          calculation: 'If CA = ₹200 Cr, Inventory = ₹50 Cr, CL = ₹150 Cr → Ratio = 1.0',
          ideal: '> 1.0 is good',
          importance: 'Medium'
        }
      ]
    },
    {
      id: 'leverage',
      name: 'Leverage Ratios',
      description: 'Measure company debt levels and financial risk',
      icon: <Scale className="w-5 h-5" />,
      color: 'from-red-500 to-orange-500',
      ratios: [
        {
          name: 'Debt to Equity',
          formula: 'Total Debt ÷ Shareholders\' Equity',
          interpretation: 'Company debt relative to equity',
          calculation: 'If Debt = ₹400 Cr, Equity = ₹500 Cr → D/E = 0.8',
          ideal: '< 1.0 for most industries',
          importance: 'High'
        },
        {
          name: 'Interest Coverage Ratio',
          formula: 'EBIT ÷ Interest Expense',
          interpretation: 'Ability to pay interest expenses from earnings',
          calculation: 'If EBIT = ₹150 Cr, Interest = ₹30 Cr → Coverage = 5x',
          ideal: '> 3x is comfortable',
          importance: 'High'
        }
      ]
    },
    {
      id: 'efficiency',
      name: 'Efficiency Ratios',
      description: 'Measure how efficiently company uses its assets',
      icon: <RefreshCw className="w-5 h-5" />,
      color: 'from-purple-500 to-pink-500',
      ratios: [
        {
          name: 'Inventory Turnover',
          formula: 'COGS ÷ Average Inventory',
          interpretation: 'How quickly inventory is sold and replaced',
          calculation: 'If COGS = ₹600 Cr, Avg Inventory = ₹100 Cr → Turnover = 6x',
          ideal: 'Higher is better',
          importance: 'Medium'
        },
        {
          name: 'Receivables Turnover',
          formula: 'Revenue ÷ Average Receivables',
          interpretation: 'How quickly company collects payments',
          calculation: 'If Revenue = ₹1,000 Cr, Avg Receivables = ₹200 Cr → Turnover = 5x',
          ideal: 'Higher is better',
          importance: 'Medium'
        }
      ]
    }
  ];

  const valuationMethods = [
    {
      method: 'P/E Ratio Comparison',
      description: 'Compare price-to-earnings ratio with peers and history',
      steps: [
        'Calculate current P/E ratio: Market Price ÷ EPS',
        'Compare with 5-year average P/E',
        'Compare with sector average P/E',
        'Compare with benchmark index P/E',
        'Assess premium/discount'
      ],
      example: 'If stock trades at P/E 25 vs sector average 20 → 25% premium',
      ideal: 'Lower P/E generally better, but consider growth'
    },
    {
      method: 'Discounted Cash Flow (DCF)',
      description: 'Intrinsic value based on projected future cash flows',
      steps: [
        'Project free cash flows for 5-10 years',
        'Estimate terminal value at end of projection',
        'Determine appropriate discount rate (WACC)',
        'Discount all future cash flows to present value',
        'Calculate per-share value'
      ],
      example: 'Sum of discounted cash flows = Intrinsic value',
      ideal: 'Stock undervalued if market price < DCF value'
    },
    {
      method: 'Relative Valuation',
      description: 'Value company relative to peers using various multiples',
      steps: [
        'Select appropriate valuation multiples',
        'Gather peer company data',
        'Calculate average/median multiples',
        'Apply multiples to company metrics',
        'Determine fair value range'
      ],
      example: 'Using P/B, P/S, EV/EBITDA multiples',
      ideal: 'Consistent results across multiple methods'
    }
  ];

  const educationalCaseStudy = {
    company: "Educational Company: ABC Manufacturing Ltd.",
    scenario: "Analyze this fictional company using learned concepts:",
    data: {
      revenue: "₹1,000 Crores",
      netProfit: "₹120 Crores",
      assets: "₹2,000 Crores",
      equity: "₹800 Crores",
      debt: "₹400 Crores",
      currentAssets: "₹500 Crores",
      currentLiabilities: "₹300 Crores",
      eps: "₹40"
    },
    analysisQuestions: [
      "Calculate and interpret Return on Equity (ROE)",
      "Calculate Debt to Equity ratio",
      "Calculate Current Ratio",
      "If sector average P/E is 25, what would be fair price?",
      "Identify potential strengths and weaknesses"
    ],
    learningObjectives: [
      "Apply ratio formulas to real data",
      "Interpret financial health indicators",
      "Make comparative assessments",
      "Develop investment thesis"
    ]
  };

  const validateForm = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
      errors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.occupation.trim()) {
      errors.occupation = 'Occupation is required';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // In a real application, you would send this data to your backend
      console.log('Form submitted:', formData);
      
      // Simulate form submission
      setTimeout(() => {
        setFormSubmitted(true);
        
        // After 3 seconds, trigger download
        setTimeout(() => {
          triggerDownload();
          setShowContactForm(false);
          setFormSubmitted(false);
          resetForm();
        }, 3000);
      }, 1000);
    }
  };

  const triggerDownload = () => {
    // Create a mock download
    const link = document.createElement('a');
    link.href = '/case-study-workbook.pdf'; // This would be your actual file URL
    link.download = 'Financial_Analysis_Case_Study_Workbook.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show success message
    alert('Thank you! Your case study workbook is downloading now.');
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      occupation: '',
      purpose: ''
    });
    setFormErrors({});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Contact Form Modal
  const ContactFormModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center">
              <div className="p-2 rounded-lg bg-blue-100 text-blue-600 mr-3">
                <Download className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Download Case Study Workbook</h3>
            </div>
            <button
              onClick={() => {
                setShowContactForm(false);
                resetForm();
                setFormSubmitted(false);
              }}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {formSubmitted ? (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
                <Check className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Thank You!</h4>
              <p className="text-gray-600 mb-4">
                Your information has been submitted successfully.
              </p>
              <p className="text-gray-500 text-sm">
                Your download will start automatically in a moment...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`pl-10 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                        formErrors.name ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter your full name"
                    />
                  </div>
                  {formErrors.name && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`pl-10 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                        formErrors.email ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter your email"
                    />
                  </div>
                  {formErrors.email && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`pl-10 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                        formErrors.phone ? 'border-red-300' : 'border-gray-300'
                      }`}
                      placeholder="Enter your phone number"
                    />
                  </div>
                  {formErrors.phone && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Occupation / Profession *
                  </label>
                  <select
                    name="occupation"
                    value={formData.occupation}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                      formErrors.occupation ? 'border-red-300' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select your occupation</option>
                    <option value="student">Student</option>
                    <option value="investor">Investor</option>
                    <option value="analyst">Financial Analyst</option>
                    <option value="trader">Trader</option>
                    <option value="professional">Working Professional</option>
                    <option value="other">Other</option>
                  </select>
                  {formErrors.occupation && (
                    <p className="mt-1 text-sm text-red-600">{formErrors.occupation}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Purpose of Download
                  </label>
                  <textarea
                    name="purpose"
                    value={formData.purpose}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Tell us how you plan to use this workbook..."
                  />
                </div>

                <div className="text-xs text-gray-500">
                  <p>By submitting this form, you agree to receive educational content and updates. We respect your privacy and will not share your information.</p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium rounded-xl hover:shadow-lg transition-all flex items-center justify-center"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Workbook Now
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowContactForm(false);
                    resetForm();
                  }}
                  className="w-full py-2 px-4 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      {showContactForm && <ContactFormModal />}
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl mb-6">
            <Calculator className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Financial Ratios & Valuation Masterclass
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn to calculate, interpret, and use financial ratios for investment analysis
          </p>
        </div>

        {/* Ratio Categories */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Financial Ratio Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ratioCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`text-left p-6 rounded-2xl border-2 transition-all ${
                  activeCategory === category.id
                    ? `bg-gradient-to-r ${category.color} text-white shadow-xl`
                    : 'bg-white border-gray-200 text-gray-900 hover:shadow-lg'
                }`}
              >
                <div className="flex items-center mb-4">
                  <div className={`p-3 rounded-xl ${
                    activeCategory === category.id ? 'bg-white/20' : 'bg-gray-100'
                  }`}>
                    {category.icon}
                  </div>
                  <div className="ml-3">
                    <h3 className="font-bold">{category.name}</h3>
                    <div className="text-xs opacity-80">
                      {category.ratios.length} key ratios
                    </div>
                  </div>
                </div>
                <p className={`text-sm mb-3 ${
                  activeCategory === category.id ? 'text-white/90' : 'text-gray-600'
                }`}>
                  {category.description}
                </p>
                <div className="space-y-1">
                  {category.ratios.slice(0, 2).map((ratio, idx) => (
                    <div key={idx} className="flex items-center text-sm">
                      <div className={`w-2 h-2 rounded-full mr-2 ${
                        activeCategory === category.id ? 'bg-white' : 
                        category.color.includes('green') ? 'bg-green-500' :
                        category.color.includes('blue') ? 'bg-blue-500' :
                        category.color.includes('red') ? 'bg-red-500' : 'bg-purple-500'
                      }`}></div>
                      {ratio.name}
                    </div>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Active Category Details */}
        <div className="mb-12">
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center">
                <div className={`p-4 rounded-xl bg-gradient-to-r ${
                  ratioCategories.find(c => c.id === activeCategory)?.color
                } text-white mr-4`}>
                  {ratioCategories.find(c => c.id === activeCategory)?.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {ratioCategories.find(c => c.id === activeCategory)?.name}
                  </h3>
                  <p className="text-gray-600">
                    {ratioCategories.find(c => c.id === activeCategory)?.description}
                  </p>
                </div>
              </div>
              <div className="text-sm text-gray-500">
                Educational Content
              </div>
            </div>

            <div className="space-y-6">
              {ratioCategories.find(c => c.id === activeCategory)?.ratios.map((ratio, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mr-3">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-gray-900">{ratio.name}</h4>
                        <div className={`text-xs px-2 py-1 rounded-full inline-block mt-1 ${
                          ratio.importance === 'High' ? 'bg-red-100 text-red-800' :
                          ratio.importance === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {ratio.importance} Importance
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500">Ideal Range</div>
                      <div className="font-bold text-green-600">{ratio.ideal}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">Formula:</div>
                      <div className="font-mono bg-gray-50 p-3 rounded-lg text-blue-600">
                        {ratio.formula}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">Interpretation:</div>
                      <p className="text-gray-600">{ratio.interpretation}</p>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-700 mb-2">Example Calculation:</div>
                      <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                        {ratio.calculation}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Valuation Methods */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Valuation Approaches</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {valuationMethods.map((method, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white mr-3">
                    <Target className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{method.method}</h3>
                </div>
                
                <p className="text-gray-600 mb-4">{method.description}</p>
                
                <div className="mb-4">
                  <div className="text-sm font-medium text-gray-700 mb-2">Steps:</div>
                  <ol className="space-y-2 pl-4">
                    {method.steps.map((step, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-600">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-2 mt-0.5">
                          {idx + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
                
                <div className="pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-500 mb-1">Example:</div>
                  <div className="text-sm text-gray-700">{method.example}</div>
                  <div className="mt-2 text-sm font-medium text-green-600">{method.ideal}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Educational Case Study */}
        <div className="bg-[#144443] rounded-2xl p-8 text-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-xl mb-4">
                <GraduationCap className="w-6 h-6 text-blue-300" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Educational Case Study</h3>
              <p className="text-gray-300">{educationalCaseStudy.scenario}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold mb-4 text-blue-300">Company Financial Data</h4>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {Object.entries(educationalCaseStudy.data).map(([key, value]) => (
                    <div key={key} className="bg-white/10 rounded-xl p-4">
                      <div className="text-sm text-gray-300 mb-1">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </div>
                      <div className="text-lg font-bold text-white">{value}</div>
                    </div>
                  ))}
                </div>

                <h4 className="font-semibold mb-4 text-blue-300">Analysis Questions</h4>
                <ul className="space-y-3">
                  {educationalCaseStudy.analysisQuestions.map((question, idx) => (
                    <li key={idx} className="flex items-start text-gray-300">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center mr-3 mt-0.5">
                        {idx + 1}
                      </span>
                      {question}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h4 className="font-semibold mb-4 text-green-300">Learning Objectives</h4>
                <ul className="space-y-3 mb-6">
                  {educationalCaseStudy.learningObjectives.map((objective, idx) => (
                    <li key={idx} className="flex items-start text-gray-300">
                      <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                      {objective}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-6 border-t border-white/20">
                  <h4 className="font-semibold mb-3 text-yellow-300">Educational Tip</h4>
                  <p className="text-sm text-gray-300">
                    Always use multiple valuation methods and compare results. 
                    Look for consensus among different approaches rather than relying on a single method.
                  </p>
                </div>

                <button
                  onClick={() => setShowContactForm(true)}
                  className="mt-6 w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:shadow-lg transition-all flex items-center justify-center"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Case Study Workbook
                </button>

                <p className="text-xs text-gray-400 text-center mt-4">
                  Fill out a brief form to download the complete workbook
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialRatiosEducation;