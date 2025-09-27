// components/HeroSection.jsx
import { useEffect, useRef } from 'react';

const HeroSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Initialize animations when component mounts
    const elements = sectionRef.current?.querySelectorAll('.wow');
    elements?.forEach((el, index) => {
      const delay = el.getAttribute('data-wow-delay') || '0s';
      el.style.animationDelay = delay;
      el.classList.add('animate-fade-in-up');
    });
  }, []);

  const ArrowIcon = () => (
    <svg width="18" height="26" viewBox="0 0 18 26" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 10.5H17.75L4 25.5L7.75 14.25H0.25L10.25 0.5L9 10.5Z" fill="currentColor"/>
    </svg>
  );

  const RightArrowIcon = () => (
    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  );

  return (
    <section ref={sectionRef} className="hero-section hero-7 relative min-h-screen flex items-center overflow-hidden">
      {/* Background Layer */}
      <div 
        className="bg-layer absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: "url('/images/home-7/banner/banner-image.jpg')" }}
      ></div>
      
      {/* Banner Shape */}
      <div className="banner-shape absolute bottom-0 left-0 w-full z-10">
        <img 
          src="/images/home-7/banner/banner-shape.jpg" 
          alt="Banner shape" 
          className="w-full h-auto"
        />
      </div>

      {/* Container */}
      <div className="container-fluid mx-auto px-4 relative z-20">
        <div className="banner-content max-w-4xl relative">
          {/* Animated Icons */}
          <div className="anim-icons absolute -top-20 -left-10 w-full h-full pointer-events-none">
            {/* Shape Image 1 */}
            <div className="shape-image-1 absolute top-20 left-10 animate-float-bob-x">
              <img 
                src="/images/home-7/banner/shape-image1.png" 
                alt="Shape 1" 
                className="w-24 h-24 opacity-60"
              />
            </div>
            
            {/* Shape Image 2 */}
            <div className="shape-image-2 absolute top-40 right-10 animate-float-bob-x-reverse">
              <img 
                src="/images/home-7/banner/shape-image2.png" 
                alt="Shape 2" 
                className="w-20 h-20 opacity-60"
              />
            </div>
          </div>

          {/* Banner Know Box */}
          <div className="banner-know-box wow fadeInUp mb-8 inline-flex items-center bg-black bg-opacity-30 backdrop-blur-sm rounded-full px-6 py-3 border border-white border-opacity-20 animate-fade-in-up">
            <div className="icon mr-3 text-white">
              <ArrowIcon />
            </div>
            <div className="text text-white font-medium text-sm md:text-base">
              Reliable And Fast Business Solutions
            </div>
          </div>

          {/* Main Title */}
          <h1 className="title wow fadeInUp text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in-up">
            Market Smarter <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Grow Faster
            </span>
          </h1>

          {/* Description Text */}
          <p className="banner-text wow fadeInUp text-lg md:text-xl text-white text-opacity-90 mb-8 max-w-2xl leading-relaxed animate-fade-in-up">
            They analyse existing Marketing policies or help clients select the most suitable policies for health life property
          </p>

          {/* CTA Button */}
          <div className="hero-button wow fadeInUp animate-fade-in-up">
            <a 
              href="page-contact.html" 
              className="theme-btn btn-style-two inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Lets Talk With Us
              <i className="icon ml-3">
                <RightArrowIcon />
              </i>
            </a>
          </div>
        </div>
      </div>
        {/* // dsfasdASASDadads */}
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent opacity-60 z-10"></div>
    </section>
  );
};

export default HeroSection;