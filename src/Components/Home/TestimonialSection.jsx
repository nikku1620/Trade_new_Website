import React from 'react';

const TestimonialSection = () => {
  const testimonials = [
    {
      id: 1,
      image: "/assets/images/home-7/testimonial/testimonial-image-1.jpg",
      logo: "/assets//images/home-7/testimonial/netflix.png",
      text: "We get absolutely raving reviews from our sales and customer support teams using close. Even our co- sales founders are very happy. We get absolutely raving reviews from our Even our co- founders are very happy for services",
      name: "Rudra Ghosh",
      designation: "Founder & CEO",
      rating: "4.9",
      videoLink: "https://www.youtube.com/watch?v=Lplq8RjQ0zU"
    },
    {
      id: 2,
      image: "/assets//images/home-7/testimonial/testimonial-image-2.jpg",
      logo: "/assets//images/home-7/testimonial/shopify.png",
      text: "We get absolutely raving reviews from our sales and customer support teams using close. Even our co- sales founders are very happy. We get absolutely raving reviews from our Even our co- founders are very happy for services",
      name: "Rudra Ghosh",
      designation: "Business Owner",
      rating: "4.9",
      videoLink: "https://www.youtube.com/watch?v=Lplq8RjQ0zU"
    },
    {
      id: 3,
      image: "/assets//images/home-7/testimonial/testimonial-image-3.jpg",
      logo: "/assets//images/home-7/testimonial/spotify.png",
      text: "We get absolutely raving reviews from our sales and customer support teams using close. Even our co- sales founders are very happy. We get absolutely raving reviews from our Even our co- founders are very happy for services",
      name: "Rudra Ghosh",
      designation: "CO Founder",
      rating: "4.9",
      videoLink: "https://www.youtube.com/watch?v=Lplq8RjQ0zU"
    }
  ];

  return (
    <section className="testimonial-section-five pt-120 pb-120">
      <div className="auto-container">
        <div className="row">
          {/* Left Column - Sticky Title Box */}
          <div className="col-xl-5 col-lg-4">
            <div className="title-box sticky-style mb-30">
              <div className="sec-title mb-30">
                <h6 className="sub-title fadeInUp">
                  <span className="triangle triangle1"></span>
                  <span className="triangle triangle2"></span>
                  Testimonials
                </h6>
                <h2 className="title fadeInUp" 
                    data-wow-delay=".2s">
                  What our Client Says About our Services
                </h2>
              </div>
              <a 
                href="page-contact.html" 
                className="theme-btn btn-style-two"
              >
                Get In Touch
                <span className="icon">
                  <i className="flaticon-finance-arrow-right-svgrepo-com1-2"></i>
                </span>
              </a>
            </div>
          </div>

          {/* Right Column - Testimonials */}
          <div className="col-xl-7 col-lg-8">
            <div className="testimonials-outer">
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.id} className="testimonial-block-five" data-wow-delay={`${0.2 + index * 0.2}s`}>
                  <div className="inner-box">
                    <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                      {/* Thumb with Video Button */}
                      <figure className="thumb ">
                        <div className="relative group">
                          <img 
                            src={testimonial.image} 
                            alt={testimonial.name}
                          />
                          <a 
                            href={testimonial.videoLink}
                            className="video-btn playbtnanim"
                            data-fancybox="gallery"
                          >
                         <i className="fa-sharp fa-solid fa-play"></i>
                         
                          </a>
                        </div>
                      </figure>

                      {/* Content Box */}
                      <div className="content-box">
                        {/* Company Logo */}
                        <div className="logo ">
                          <img 
                            src={testimonial.logo} 
                            alt="Company Logo" 
                          />
                        </div>

                        {/* Testimonial Text */}
                        <div className="text">
                          {testimonial.text}
                        </div>

                        {/* Info Box */}
                        <div className="info-box">
                          {/* User Info */}
                          <div className="user-info">
                            <h4 className="name">
                              {testimonial.name}
                            </h4>
                            <span className="designation">
                              {testimonial.designation}
                            </span>
                          </div>

                          {/* Rating Info */}
                          <div className="rating-info">
                            <div className="ratingg">
                              {testimonial.rating}
                            </div>
                            <i className="icon fa fa-star"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;