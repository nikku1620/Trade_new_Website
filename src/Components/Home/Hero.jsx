// components/HeroSection.jsx
const HeroSection = () => {
  return (
    <section className="hero-section hero-7">
      {/* Background Layer */}
      <div 
        className="bg-layer"
        style={{ backgroundImage: 'url(/assets/images/home-7/banner/banner-image.jpg)' }}
      ></div>
      
      {/* Banner Shape */}
      <div className="banner-shape">
        <img 
          src="/assets/images/home-7/banner/banner-shape.jpg" 
          alt="Banner shape" 
       
        />
      </div>

      {/* Container */}
      <div className="container-fluid ">
        <div className="banner-content ">
          
          {/* Animated Icons */}
          <div className="anim-icons">
            <div className="shape-image-1 float-bob-x">
              <img 
                src="/assets/images/home-7/banner/shape-image1.png" 
                alt="Shape 1" 
               
              />
            </div>
            <div className="shape-image-2 float-bob-x">
              <img 
                src="/assets/images/home-7/banner/shape-image2.png" 
                alt="Shape 2" 
              
              />
            </div>
          </div>

          {/* Know Box */}
          <div className="banner-know-box fadeInUp">
            <div className="icon">
              <svg width="18" height="26" viewBox="0 0 18 26" fill="currentColor">
                <path d="M9 10.5H17.75L4 25.5L7.75 14.25H0.25L10.25 0.5L9 10.5Z"/>
              </svg>
            </div>
            <div className="text font-medium">Reliable And Fast Business Solutions</div>
          </div>

          {/* Main Title */}
          <h1 className="title wow fadeInUp"  data-wow-delay=".4s">
            Market Smarter <br />
            <span className="">Grow Faster</span>
          </h1>

          {/* Description */}
          <p className="banner-text wow fadeInUp"  data-wow-delay=".4s">
            They analyse existing Marketing policies or help clients select the most suitable policies for health life property
          </p>

          {/* CTA Button */}
          <div className="hero-button  fadeInUp animated">
            <a 
              href="page-contact.html" 
              className="theme-btn btn-style-two"
            >
              <span>Lets Talk With Us</span>
              <i className="icon flaticon-finance-arrow-right-svgrepo-com1-2">
              
              </i>
            </a>
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animation-delay-1000 {
          animation-delay: 1s;
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-300 {
          animation-delay: 0.3s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;