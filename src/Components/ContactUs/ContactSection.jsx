// components/ContactSection.jsx
import { useEffect } from 'react';

const ContactSection = () => {
  useEffect(() => {
    // Initialize Wow.js animations (you'll need to install wow.js)
    if (typeof window !== 'undefined') {
      const WOW = require('wow.js');
      new WOW().init();
    }
  }, []);

  return (
    <section className="contact-details fix section-padding">
      <div className="auto-container">
        <div className="row g-5">
          {/* Address Block */}
          <div className="col-md-6 col-lg-4 wow fadeInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
            <div className="contact-details-block shadow-md">
              <div className="inner-box">
                <div className="icon">
                  <i className="lnr-icon-map-marker"></i>
                </div>
                <h4 className="title">address line</h4>
                <p className="text">
                  Bowery St, New York, 37 USA
                  <br />
                  NY 10013,USA
                </p>
              </div>
            </div>
          </div>

          {/* Phone Block */}
          <div className="col-md-6 col-lg-4 wow fadeInLeft" data-wow-delay="200ms" data-wow-duration="1500ms">
            <div className="contact-details-block shadow-md">
              <div className="inner-box">
                <div className="icon">
                  <i className="lnr-icon-phone-handset"></i>
                </div>
                <h4 className="title">address line</h4>
                <p className="text">
                  +1255 - 568 - 6523 4374-221
                  <br />
                  +1255 - 568 - 6523
                </p>
              </div>
            </div>
          </div>

          {/* Email Block */}
          <div className="col-md-6 col-lg-4 wow fadeInLeft" data-wow-delay="400ms" data-wow-duration="1500ms">
            <div className="contact-details-block shadow-md">
              <div className="inner-box">
                <div className="icon">
                  <i className="lnr-icon-envelope"></i>
                </div>
                <h4 className="title">Mail Adress</h4>
                <p className="text">
                  <a 
                    href="/cdn-cgi/l/email-protection" 
                    className="__cf_email__" 
                    data-cfemail="51343c30383d113429303c213d347f323e3c"
                  >
                    [email&#160;protected]
                  </a>
                  <br />
                  <a 
                    href="/cdn-cgi/l/email-protection" 
                    className="__cf_email__" 
                    data-cfemail="4a23242c250a33253f382e25272b232464292527"
                  >
                    [email&#160;protected]
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-100">
          <div className="row g-5">
            {/* Left Column - Contact Info & Map */}
            <div className="col-lg-6 content-column">
              <div className="inner-column">
                <div className="sec-title mb-30">
                  <h2 className="title wow splt-txt" data-splitting>
                    Get in touch
                  </h2>
                  <p className="text wow fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit mattis
                    faucibus <br /> odio feugiat arc dolor.
                  </p>
                </div>
                <div className="google-map">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60838472.930255905!2d54.913433238070375!3d21.45730366517529!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3663f18a24cbe857%3A0xa9416bfcd3a0f459!2sAsia!5e0!3m2!1sen!2sbd!4v1746550690065!5m2!1sen!2sbd" 
                    style={{ border: 0 }}
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Google Maps Location"
                  ></iframe>
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="col-lg-6 content-column">
              <div className="inner-column right-column">
                <div className="sec-title mb-30">
                  <h2 className="title wow splt-txt" data-splitting>
                    Fill Up The Form
                  </h2>
                  <p className="text wow fadeInUp" data-wow-delay="200ms" data-wow-duration="1500ms">
                    Your email address will not be published. Required fields are marked *
                  </p>
                </div>
                
                <form id="contact_form" name="contact_form" action="includes/sendmail.php" method="post">
                  {/* Name Field */}
                  <div className="type-feild">
                    <i className="fa-light fa-user"></i>
                    <input 
                      name="form_name" 
                      className="required" 
                      type="text" 
                      placeholder="Your Name*" 
                      required
                    />
                  </div>
                  
                  {/* Email Field */}
                  <div className="type-feild">
                    <i className="fa-light fa-envelope"></i>
                    <input 
                      name="form_email" 
                      className="required" 
                      type="email" 
                      placeholder="Email Address*" 
                      required
                    />
                  </div>
                  
                  {/* Message Field */}
                  <div className="type-feild">
                    <i className="fa-light fa-pen-to-square"></i>
                    <textarea 
                      name="form_message" 
                      className="required" 
                      placeholder="Enter Your Message here"
                      rows="5"
                      required
                    ></textarea>
                  </div>
                  
                  {/* Submit Button */}
                  <button type="submit" className="theme-btn btn-style-one rounded-0">
                    <i className="me-2 fa-light fa-paper-plane"></i> 
                    Get In Touch
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;