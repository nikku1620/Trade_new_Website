import React from 'react';

const FinanceServices = () => {
  return (
    <>
      {/* Feature Growth Section */}
      <section className="feature-growth-section fix section-padding bg-[#f6f5ef]">
        <div className="auto-container">
          <div className="sec-title">
            <div className="row g-4 justify-content-between align-items-center">
              <div className="col-xl-6 col-lg-8">
                <h2 className="wow fadeInUp" data-wow-delay=".2s">
                  Bonus Topics
                </h2>
              </div>
             
            </div>
          </div>

          <div className="row">
            {/* Strategic Investments */}
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow bounceInUp" data-wow-delay="00ms" data-wow-duration="1500ms">
              <div className="feature-growth-box-items mb-5 mb-xl-0">
                <div className="icon">
                  <i className="flaticon-finance-Starategic-Invesment" />
                </div>
                <div className="content">
                  <h3>Geopolitical Effect <br />on Stock Market</h3>
                  <p>Learn how global events (wars, elections, policies) influence market volatility and investor sentiment.</p>
                </div>
              </div>
            </div>

            {/* Putting Customers First */}
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow bounceInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
              <div className="feature-growth-box-items mb-5 mb-xl-0">
                <div className="icon">
                  <i className="flaticon-finance-investment-1" />
                </div>
                <div className="content">
                  <h3>US Market <br />Analysis</h3>
                  <p>Understand how trends in the US markets (like S&P 500, Fed decisions) impact Indian and global markets.</p>
                </div>
              </div>
            </div>

            {/* Smarter Business Decisions */}
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow bounceInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
              <div className="feature-growth-box-items mb-5 mb-xl-0">
                <div className="icon">
                  <i className="flaticon-finance-investment-1" />
                </div>
                <div className="content">
                  <h3>How to Use AI <br />in Finding Trades</h3>
                  <p>Explore how to integrate AI tools to scan, filter, and predict high-probability trading setups.<br /><br /></p>
                </div>
              </div>
            </div>

            {/* Driving Innovation */}
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow bounceInUp" data-wow-delay="400ms" data-wow-duration="1500ms">
              <div className="feature-growth-box-items mb-5 mb-xl-0">
                <div className="icon">
                  <i className="flaticon-finance-iteration-1" />
                </div>
                <div className="content">
                  <h3>Feeding All Your<br /> Knowledge to AI</h3>
                  <p>Learn how to document and input your trading strategies, indicators, and patterns into AI platforms for
                    automation.</p>
                </div>
              </div>
            </div>
            {/* Driving Innovation */}
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow bounceInUp" data-wow-delay="400ms" data-wow-duration="1500ms">
              <div className="feature-growth-box-items mb-5 mb-xl-0">
                <div className="icon">
                  <i className="flaticon-finance-iteration-1" />
                </div>
                <div className="content">
                  <h3>Combining AI and Your<br />Experience for Best Trades</h3>
                  <p>Use a hybrid model where AI handles data and you apply discretionary judgment for optimal trade decisions.</p>
                </div>
              </div>
            </div>
        
          {/* Driving Innovation */}
          <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6 wow bounceInUp" data-wow-delay="400ms" data-wow-duration="1500ms">
            <div className="feature-growth-box-items mb-5 mb-xl-0">
              <div className="icon">
                <i className="flaticon-finance-iteration-1" />
              </div>
              <div className="content">
                <h3>Using Geopolitics, US Market,<br /> and AI for Buy/Sell Calls</h3>
                <p>Learn to sync macro events, market signals, and AI outputs to generate precise buy/sell calls with high
                  conviction.</p>
              </div>
            </div>
          </div>

  </div>
        </div>
          {/* CTA Section */}
        <div className="m-auto mt-40 w-[1300px] bg-white rounded-2xl shadow-lg border border-gray-200 p-8 text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <button className=" theme-btn btn-style-one font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl">
              Start Learning Journey
            </button>
            <button className="px-8 py-3 bg-white text-gray-800 font-semibold rounded-lg border-2 border-green-500 hover:border-green-800 hover:bg-gray-50 transition-all">
              Download Syllabus
            </button>
          </div>
          <p className="text-gray-500 text-sm mt-4">
            Join 2,000+ traders who have mastered algorithmic trading
          </p>
        </div>
      </section>
    </>
  );
};

export default FinanceServices;