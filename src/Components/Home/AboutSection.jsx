import React from 'react';

const AboutSection = () => {
  return (
    <section className="about-section-four  fix section-padding ">
      {/* Background Shapes */}
      <div className="arrow-shape-1 bounce-x ">
        <img src="/assets/images/home-7/about/arrow-1.png" alt="arrow" />
      </div>
      <div className="arrow-shape-2 bounce-x">
        <img src="/assets/images/home-7/about/arrow-1.png" alt="arrow" />
      </div>
      <div className="shape-1 ">
        <img src="/assets/images/home-7/about/shape-1.png" alt="shape" />
      </div>

      <div className="auto-container">
        <div className="row g-4 align-items-center">
          <div className="col-lg-6 ">
            <div className="about-image-four img-custom-anim-left animated ">
              <div className="about-image">
                <img 
                  src="/assets/images/home-7/about/about-01.png" 
                  alt="about" 
                
                />
              </div>
              <div className="shape-bg1"></div>
             <div class="about-counter-four w-[163px]">
							<div class="count-box counted">
								<div class="counter"><span class="count-text" data-speed="3000" data-stop="25">25</span>+</div>
								<div class="counter-title">Years of <br/>Experience</div>
							</div>
						</div>
            </div>
          </div>

          <div className="col-lg-6 ">
            <div className="about-content-four">
              <div className="sec-title mb-30">
                <h6 className="sub-title light fadeInUp">
                  <span className="triangle triangle1"></span>
                  <span className="triangle triangle2"></span>
                  Who We Are
                </h6>
                <h2 className="title light fadeInUp " data-wow-delay=".2s">
                  Increase your money systematically
                </h2>
              </div>

              <div className="icon-items-area ">
                <div className="icon-items fadeInUp" data-wow-delay=".3s">
                  <div className="icon-box">
                    <div className="icon">
                      <i className="flaticon-business-028-briefcase"></i>
                    </div>
                  </div>
                  <h6 className="icon-title">
                    Worldwide <br />business Grow
                  </h6>
                </div>

                <div className="icon-items  fadeInUp" data-wow-delay=".5s">
                  <div className="icon-box ">
                    <div className="icon">
                      <i className="flaticon-business-006-target"></i>
                    </div>
                  </div>
                  <h6 className="icon-title ">
                    business Strategy & <br /> growth planning
                  </h6>
                </div>
              </div>

              <p className="about-text  fadeInUp" data-wow-delay=".5s">
                everyone with high and useful reward for his/her trading, purchase and investment. Our goal is to make the Discover the transformative power of our solutions. Learn how we've helped businesses of all sizes overcome challenges.
              </p>

              <a 
                href="page-contact.html" 
                className="theme-btn btn-style-two fadeInUp"
                data-wow-delay=".7s"
              >
                Lets Talk With Us
                <span className="icon">
                  <i className="flaticon-finance-arrow-right-svgrepo-com1-2"></i>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;