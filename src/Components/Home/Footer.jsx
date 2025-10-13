import React from 'react';

const Footer = () => {
  return (
    <footer className="footer-section-1 fix footer-bg bg-cover" 
            style={{ backgroundImage: 'url(/assets/images/home-1/footer-shape.png)' }}>
      {/* Background Shapes */}
      <span className="circle-shape"></span>
      <span className="circle-shape-2"></span>
      
      <div className="auto-container">
        {/* Newsletter Section */}
        <div className="footer-newsletter-wrapper">
          <div className="footer-newsletter-left fadeInUp" data-wow-delay=".3s">
            <div className="icon">
              <i className="lnr-icon-envelope"></i>
            </div>
            <h3 className="text-white font-weight-700 font-size-28">
              subscribe to <br /> newsletter
            </h3>
          </div>
          
          <form className="fadeInUp" data-wow-delay=".5s">
            <div className="form-clt">
              <input 
                type="text" 
                name="email" 
                id="email2" 
                placeholder="Your email address"        
             />
              <button 
                className="arrow-icon"
                type="submit"
              >
                <i className="lnr-icon-arrow-right"></i>
              </button>
            </div>
          </form>
        </div>

        {/* Footer Widgets */}
        <div className="footer-widget-wrapper">
          <div className="row justify-between">
            {/* Logo and Social */}
            <div className="col-xl-3 col-lg-3 col-md-4 col-sm-6 fadeInUp" data-wow-delay=".2s">
              <div className="footer-widget-items mt-8">
                <div className="widget-title mb-25">
                  <a href="index.html" className="footer-logo">
                    <img src="/assets/images/home-1/logo/white-logo.svg" alt="logo"/>
                  </a>
                </div>
                <div className="footer-content">
                  <p>everyone with high and useful reward for his/her trading</p>
                  <div className="social-icon">
                    <a href="#" >
                      <i className="fa-brands fa-facebook-f"></i>
                    </a>
                    <a href="#" >
                      <i className="fa-brands fa-x-twitter"></i>
                    </a>
                    <a href="#">
                      <i className="fa-brands fa-instagram"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Company Links */}
            <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6 fadeInUp" data-wow-delay=".4s">
              <div className="footer-widget-items mt-30">
                <div className="widget-title mb-25">
                  <h3 className="font-size-24 text-white font-weight-500">Company</h3>
                </div>
                <ul className="user-links">
                  <li><a href="index.html">Home</a></li>
                  <li><a href="page-about.html">About us</a></li>
                  <li><a href="page-services.html">Services</a></li>
                  <li><a href="page-contact.html">Contact Us</a></li>
                </ul>
              </div>
            </div>

            {/* Support Links */}
            <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6 fadeInUp" data-wow-delay=".6s">
              <div className="footer-widget-items mt-30">
                <div className="widget-title mb-25">
                  <h3 className="font-size-24 text-white font-weight-500">Support</h3>
                </div>
                <ul className="user-links">
                  <li><a href="page-service-details.html">Customer Support</a></li>
                  <li><a href="page-service-details.html">Privacy & policy</a></li>
                  <li><a href="page-service-details.html">Terms & condition</a></li>
                  <li><a href="page-service-details.html">Help Center</a></li>
                </ul>
              </div>
            </div>

            {/* Contact Info */}
            <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6 fadeInUp" data-wow-delay=".8s">
              <div className="footer-widget-items mt-30">
                <div className="widget-title mb-25">
                  <h3 className="font-size-24 text-white font-weight-500">Contact Us</h3>
                </div>
                <ul className="contact-list">
                  <li>
                    <i className="lnr-icon-phone-handset"></i>
                    <p>
                      <a href="tel:+1050055900">+10500-55-900</a>
                    </p>
                  </li>
                  <li>
                    <i className="lnr-icon-phone-handset"></i>
                    <p>
                      <a href="mailto:[email&#160;protected]">[email&#160;protected]</a>
                    </p>
                  </li>
                  <li>
                    <i className="lnr-icon-map-marker"></i>
                    <p>44 Danwers, NY City, USA, 70-102</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="auto-container">
            <p className="fadeInUp" data-wow-delay=".3s">
              Copyright © 2025 Finclix. All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;