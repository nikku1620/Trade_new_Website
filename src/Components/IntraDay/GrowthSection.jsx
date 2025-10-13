// components/GrowthSection.jsx
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const GrowthSection = () => {
  useEffect(() => {
    // Initialize Wow.js animations
    if (typeof window !== 'undefined') {
      const WOW = require('wow.js');
      new WOW().init();
    }

    // Initialize knob/dial functionality (you might need to include the knob library)
    if (typeof window !== 'undefined' && window.jQuery) {
      const $ = window.jQuery;
      $('.dial').knob();
    }
  }, []);



  return (
    < >
 {/* Service Section */}
      <section className=" bg-[#f6f5ef] growth-section section-padding bg-cover bg-center bg-no-repeat relative overflow-hidden" style={{backgroundImage: "url('/assets/images/home-3/growth-bg.jpg')"}}>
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
                  <span className="icon ml-2"><i className="flaticon-finance-arrow-right-svgrepo-com1-2"/></span>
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
                    <div className="absolute inset-0 rounded-full border-8 border-[#C8F169] border-t-transparent border-r-transparent transform -rotate-45" style={{clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'}}></div>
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
                    <div className="absolute inset-0 rounded-full border-8 border-[#C8F169] border-t-transparent border-r-transparent transform -rotate-45" style={{clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'}}></div>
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
                    <div className="absolute inset-0 rounded-full border-8 border-[#C8F169] border-t-transparent border-r-transparent transform -rotate-45" style={{clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'}}></div>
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
    </>
  );
};

export default GrowthSection;