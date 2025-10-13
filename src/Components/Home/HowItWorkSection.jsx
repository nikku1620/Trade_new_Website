import React from 'react';

const HowItWorkSection = () => {
  return (
    <section className="how-it-work-section fix section-padding gray-bg">
      <div className="auto-container">
        {/* Section Title */}
        <div className="sec-title text-center mb-60">
          <h6 className="sub-title  fadeInUp">
            <span className="triangle triangle1 "></span>
            <span className="triangle triangle2 "></span>
            How It Work
          </h6>
          <h2 className="title wow fadeInUp " data-wow-delay=".2s">
            Behind the Scenes of Our Marketing Consulting
          </h2>
        </div>

        {/* How It Work Items */}
        <div className="how-it-work-wrapper border-none">
          <div className="row ">
            {/* Item 1 */}
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6  fadeInUp" data-wow-delay=".2s">
              <div className="how-it-work-items-style-3 style-2">
                <h3 className="number ">01</h3>
                <h4 className="title ">Strategic Growth</h4>
                <p className="text">
                  Sparking Innovation, Shaping Tomorrow successful
                </p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6  fadeInUp" data-wow-delay=".4s">
              <div className="how-it-work-items-style-3 style-2 ">
                <h3 className="number ">02</h3>
                <h4 className="title ">Fuel Innovation</h4>
                <p className="text">
                  Sparking Innovation, Shaping Tomorrow successful
                </p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6  fadeInUp" data-wow-delay=".6s">
              <div className="how-it-work-items-style-3 style-2">
                <h3 className="number ">03</h3>
                <h4 className="title ">Financial Planning</h4>
                <p className="text">
                  Helping You Stay on Track with Accurate Estimates
                </p>
              </div>
            </div>

            {/* Item 4 */}
            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6  fadeInUp" data-wow-delay=".8s">
              <div className="how-it-work-items-style-3 style-2">
                <h3 className="number ">04</h3>
                <h4 className="title ">Sustainable Success</h4>
                <p className="text ">
                  Amazing Support! with lot of ele demos to choose from top
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <h5 className="how-sec-text mt-8 lg:mt-12  fadeInUp text-center text-lg lg:text-xl text-gray-700" data-wow-delay=".3s">
          Embrace Innovation, Adapt Quickly, and Lead with Confidence.{' '}
          <a 
            href="page-contact.html" 
            className="text-blue-500 font-semibold hover:text-blue-600 transition-colors duration-300 underline"
          >
            Consult Now
          </a>
        </h5>
      </div>
    </section>
  );
};

export default HowItWorkSection;