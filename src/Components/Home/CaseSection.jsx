import React from 'react';

const CaseSection = () => {
  const caseStudies = [
    {
      id: 1,
      image: "/assets/images/home-7/case/case-three-image1.jpg",
      title: "HR Development",
      subTitle: "Consulting",
      link: "page-case-details.html"
    },
    {
      id: 2,
      image: "/assets/images/home-7/case/case-three-image2.jpg",
      title: "HR Development",
      subTitle: "Consulting",
      link: "page-case-details.html"
    },
    {
      id: 3,
      image: "/assets/images/home-7/case/case-three-image3.jpg",
      title: "HR Development",
      subTitle: "Consulting",
      link: "page-case-details.html"
    },
    {
      id: 4,
      image: "/assets/images/home-7/case/case-three-image4.jpg",
      title: "HR Development",
      subTitle: "Consulting",
      link: "page-case-details.html"
    }
  ];

  const CheckIcon = () => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="10" cy="10" r="10" fill="#C6D936" />
      <path
        d="M8.37891 13.8438L5.13672 10.6016C4.94141 10.4062 4.94141 10.0742 5.13672 9.87891L5.83984 9.17578C6.03516 8.98047 6.34766 8.98047 6.54297 9.17578L8.75 11.3633L13.4375 6.67578C13.6328 6.48047 13.9453 6.48047 14.1406 6.67578L14.8438 7.37891C15.0391 7.57422 15.0391 7.90625 14.8438 8.10156L9.10156 13.8438C8.90625 14.0391 8.57422 14.0391 8.37891 13.8438Z"
        fill="black"
      />
    </svg>
  );

  return (
    <section className="case-section-three">
      {/* Background Shapes */}
      <div className="sec-shape">
        <img 
          className="sway_Y__animation" 
          src="/assets/images/home-7/case/case-three-shape.png" 
          alt="Shape" 
        />
      </div>
      
      <div className="box-shape">
        <div className="box1 slideInUp " 
             data-wow-delay="200ms" data-wow-duration="1500ms"></div>
        <div className="box2 slideInLeft " 
             data-wow-delay="200ms" data-wow-duration="1500ms"></div>
      </div>

      <div className="outer-box">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Content Column */}
          <div className="content-column">
            <div className="inner-column">
              {/* Section Title */}
              <div className="sec-title mb-20">
                <h6 className="sub-title light fadeInUp">
                  <span className="triangle triangle1"></span>
                  <span className="triangle triangle2"></span>
                  Case Studies
                </h6>
                <h2 className="title light fadeInUp" 
                    data-wow-delay=".2s">
                  Together We Build Your Success Story
                </h2>
              </div>

              {/* Description Text */}
              <div className="text">
                Sed ut perspiciatis unde omnis iste natus voluptatem doloremque laudantium totames aperiam eaque quaesy inventore a tetar bikal architecto beatae vitae dicta.
              </div>

              {/* Info List */}
              <ul className="info fadeInDown mb-30" data-wow-delay="00ms" data-wow-duration="1500ms">
                <li>
                  <span className="mr-3 flex-shrink-0">
                    <CheckIcon />
                  </span>
                  Real-time insights to drive results.
                </li>
                <li className="flex items-center text-gray-200">
                  <span className="mr-3 flex-shrink-0">
                    <CheckIcon />
                  </span>
                  Accept fast payments directly during meetings.
                </li>
              </ul>

              {/* CTA Button */}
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

          {/* Image Column */}
          <div className="image-column">
            <div className="row g-0">
              {caseStudies.map((caseStudy) => (
                <div key={caseStudy.id} className="col-sm-6">
                  <div className="case-block-three overlay-anim">
                    {/* Image */}
                    <figure className="image">
                      <img src={caseStudy.image} alt="Case Study" />
                     </figure>
                    
                    {/* Icon */}
                    <a 
                      className="icon" href={caseStudy.link}
                    >
                      <i className="fa-solid fa-arrow-up-right"></i>
                    </a>
                    
                    {/* Content */}
                    <div className="content">
                      <h5 className="title">
                        <a href={caseStudy.link} className="hover:text-green-300 transition-colors">
                          {caseStudy.title}
                        </a>
                      </h5>
                      <h4 className="sub-title">
                        <a href={caseStudy.link} className="hover:text-gray-200 transition-colors">
                          {caseStudy.subTitle}
                        </a>
                      </h4>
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

export default CaseSection;