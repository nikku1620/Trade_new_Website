import React from 'react';

const AboutSectionThree = () => {
  return (
    <section className="about-section-three mt-12 fix pb-32 bg-white">
      <div className="auto-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Content Column */}
          <div className="w-full lg:w-1/2">
            <div className="content-column">
              <div className="content-box">
                <div className="sec-title mb-8">
                  <h2 className="text-4xl lg:text-4xl font-bold text-gray-900 mb-6 wow fadeInUp" data-wow-delay=".2s">
                    Complete Algorithmic Trading Strategy Program
                  </h2>
                  <div className="text text-gray-600 text-lg leading-relaxed">
                    Master the full lifecycle of algorithmic trading — from strategy creation to live execution.
                    Learn performance analysis, risk control, and portfolio building using real market tools.
                  </div>
                </div>

                <div className="feature-box relative bg-gray-50 p-8 rounded-2xl shadow-lg">
                  {/* Shape Image */}
                  <div className="shape-image absolute -top-6 -right-6 wow fadeInUp">
                    <img
                      src="/assets/images/home-5/about/about-shape-image.png"
                      alt="shape"
                      className="w-16 h-16"
                    />
                  </div>

                  <div className="feature-title text-xl font-bold text-gray-900 mb-6">
                    Build, Test, and Automate Strategies — No Coding Needed. Trade Smarter with Data-Driven Precision.
                  </div>

                  <ul className="feature-list space-y-4">
                    <li className="flex items-center space-x-3">
                      <span className="icon bg-[#099696] text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="fa-solid fa-check text-xs"></i>
                      </span>
                      <span className="text-gray-700">  No-code strategy creation</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <span className="icon bg-[#099696] text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="fa-solid fa-check text-xs"></i>
                      </span>
                      <span className="text-gray-700">Straddle width logic</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <span className="icon bg-[#099696] text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="fa-solid fa-check text-xs"></i>
                      </span>
                      <span className="text-gray-700"> Performance analysis</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <span className="icon bg-[#099696] text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="fa-solid fa-check text-xs"></i>
                      </span>
                      <span className="text-gray-700">Sharpe ratio</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <span className="icon bg-[#099696] text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="fa-solid fa-check text-xs"></i>
                      </span>
                      <span className="text-gray-700">Strategy refinement</span>
                    </li>
                  </ul>
                </div>

                <div className="feature-box relative bg-gray-50 p-8 mt-3 rounded-2xl shadow-lg">
                  {/* Shape Image */}
                  <div className="shape-image absolute -top-6 -right-6 wow fadeInUp">
                    <img
                      src="/assets/images/home-5/about/about-shape-image.png"
                      alt="shape"
                      className="w-16 h-16"
                    />
                  </div>

                  <div className="feature-title text-xl font-bold text-gray-900 mb-6">
                  Scale Your Trading — Create Robust Algo Portfolios, Optimize Execution, and Deploy Live Through Your Broker.
                  </div>

                  <ul className="feature-list space-y-4">
                    <li className="flex items-center space-x-3">
                      <span className="icon bg-[#099696] text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="fa-solid fa-check text-xs"></i>
                      </span>
                      <span className="text-gray-700"> Multi-strategy portfolios</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <span className="icon bg-[#099696] text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="fa-solid fa-check text-xs"></i>
                      </span>
                      <span className="text-gray-700">Expiry trading systems</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <span className="icon bg-[#099696] text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="fa-solid fa-check text-xs"></i>
                      </span>
                      <span className="text-gray-700"> Execution optimization</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <span className="icon bg-[#099696] text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="fa-solid fa-check text-xs"></i>
                      </span>
                      <span className="text-gray-700">Slippage control</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <span className="icon bg-[#099696] text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="fa-solid fa-check text-xs"></i>
                      </span>
                      <span className="text-gray-700">Live automation &amp; integration</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Image Column */}
          <div className="w-full lg:w-1/2">
            <div className="image-column">
              <div className="image-box relative">
                {/* Main About Image */}
                <div className="about-image wow fadeInUp">
                  <img
                    src="/assets/images/home-5/about/about-image.jpg"
                    alt="About our team"
                    className="w-full rounded-2xl shadow-2xl"
                  />
                </div>

                {/* Counter Box */}
                <div className="count-box absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-2xl p-6 text-center wow fadeInUp" data-wow-delay=".4s">
                  <div className="counter text-4xl font-bold text-[#099696] mb-2">
                    <span className="count-text">30</span>+
                  </div>
                  <div className="counter-title text-gray-700 font-semibold mb-2">
                    Expert Team Members
                  </div>
                  <div className="counter-btn bg-gradient-to-r from-[#099696] to-[#B2E66E] text-white px-4 py-2 rounded-full text-sm font-semibold inline-block">
                    Quick solutions
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionThree;