import React, { useState } from 'react';

const ContactArea = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  return (
    <section className="contact-two-area section-padding fix">
      <div className="auto-container">
        <div className="contact-outer">
          {/* Left Content */}
          <div className="contact-two-left">
            <div className="sec-title mb-50">
              <h6 className="sub-title light fadeInUp">
                <span className="triangle triangle1"></span>
                <span className="triangle triangle2"></span>
                Contact Us
              </h6>
              <h2 className="title light fadeInUp"
                data-wow-delay=".2s">
                Please Keep in Touch With <br />us When you want
              </h2>
            </div>

            {/* Contact Form */}
            <div className="contact-two__form">
              <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-white/20">
                <h3 className="form-title">Contact with us</h3>

                <div >
                  {/* Name Input */}
                  <div className="input">
                    <input
                      id="name"
                      placeholder="Name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Email Input */}
                  <div className="input">
                    <input
                      id="email"
                      placeholder="E-mail address"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="input">
                    <input
                      id="phone"
                      placeholder="Phone"
                      type="text"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Message Textarea */}
                  <div className="textarea">
                    <textarea
                      name="message"
                      placeholder="Message"
                      id="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="theme-btn btn-style-two"
                  data-splitting
                  data-text="Send Message"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Background Shape */}
      <div className="contact-two_shape">
        <img
          src="/assets/images/home-7/contact/shape-image.png"
          alt="Shape"

        />




        <div className='className="rounded-[20px] w-[400px]  px-[70px] py-[55px] bg-[#093736] overflow-hidden"' style={{ position: "relative", left: "920px", bottom: "300px", borderRadius: "20px" }}>
          <h2 className="text-[36px] text-white max-w-[322px] mb-[30px]" style={{
            fontWeight: "var(--h2-font-weight)",
            lineHeight: "var(--line-height-heading)"
          }}>
            Still Have you Any Question?
          </h2>

          <ul className="contact-list flex flex-col gap-3">
            <li className="list-none p-0 m-0 flex items-center gap-[17px]">
              <div className="w-[72px] h-[72px] leading-[72px] rounded-full text-center text-[30px]"
                style={{
                  backgroundColor: "var(--theme-color1)",
                  color: "var(--headings-color)"
                }}>
                <i className="lnr-icon-phone-handset"></i>
              </div>
              <div className="content">
                <h3
                  className="text-[24px] text-white font-semibold leading-[1]"
                  style={{ fontFamily: "var(--body-font)" }}
                >Call Us</h3>
                <p >
                  <a className='text-white'
                    href="tel:+184084152569"

                  >
                    +1840 8415 2569
                  </a>
                </p>
              </div>
            </li>

            <li className="list-none p-0 m-0 flex items-center gap-[17px]">
              <div className="w-[72px] h-[72px] leading-[72px] rounded-full text-center text-[30px]"
                style={{
                  backgroundColor: "var(--theme-color1)",
                  color: "var(--headings-color)"
                }}>
                <i className="lnr-icon-envelope"></i>
              </div>
              <div className="content">
                <h3
                  className="text-[24px] text-white font-semibold leading-[1]"
                  style={{ fontFamily: "var(--body-font)" }}
                >Mail Us</h3>
                <p >
                  <a className='text-white'
                    href="mailto:finclix@ourmail.com"

                  >
                    finclix@ourmail.com
                  </a>
                </p>
              </div>
            </li>
          </ul>

          <span className="ellipse-bg "></span>
        </div>






      </div>

      {/* Map Section */}
      <div
        className="contact-two__map"
        style={{ backgroundImage: 'url(/assets/images/home-7/contact/map.png)' }}
      >
        <div className="location">
          <img
            className="wow bounceIn"
            src="/assets/images/home-7/contact/map-location.png"
            alt="Location"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactArea;