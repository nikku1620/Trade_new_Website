import React from 'react';

const TeamSection = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Madison Loren",
      designation: "Chief Executive",
      image: "/assets/images/home-7/team/team-image-1.jpg",
      link: "page-team-details.html"
    },
    {
      id: 2,
      name: "Wanda Maximoff",
      designation: "Investment advisor",
      image: "/assets/images/home-7/team/team-image-2.jpg",
      link: "page-team-details.html"
    },
    {
      id: 3,
      name: "Esther Howard",
      designation: "Tax consultant",
      image: "/assets/images/home-7/team/team-image-3.jpg",
      link: "page-team-details.html"
    },
  ];

  return (
    <section className="team-section-six pt-120 pb-90 fix">
      <div className="auto-container">
        {/* Section Title */}
        <div className="sec-title mb-50">
          <div className="row g-4 justify-content-between align-items-end">
            <div className="col-xl-6 col-md-8 ">
              <h6 className="sub-title fadeInUp animated">
                <span className="triangle triangle1 "></span>
                <span className="triangle triangle2 "></span>
                Our Team
              </h6>
              <h2 className="title wow fadeInUp " data-wow-delay=".2s">
                Our Dedicated Experts at Your Service
              </h2>
            </div>
            <div className="col-xl-5 col-md-4 fadeInUp animated" data-wow-delay=".4s">
              <a 
                href="page-contact.html" 
                className="theme-btn btn-style-two"
              >
                Know More
                <span className="icon">
                  <i className="flaticon-finance-arrow-right-svgrepo-com1-2"></i>
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Team Members Grid */}
        <div className="row">
          {teamMembers.map((member, index) => (
            <div 
              key={member.id}
              className="col-lg-4 col-md-6 col-sm-6  fadeInUp" 
              data-wow-delay=".2s"
            >
              <div className="team-block-six ">
                <div className="inner-box">
                  {/* Team Image with Hover Effect */}
                  <div className="team-image">
                      <img 
                        src={member.image} 
                        alt={member.name}
                        
                      />
                      {/* Hover Image - You can use a different image here */}
                      <img 
                        src={member.image} 
                        alt={member.name}
                       
                      />
             
                  </div>
                  
                  {/* Content Box */}
                  <div className="content-box">
                    <h4 className="name ">
                      <a 
                        href={member.link}
                    >
                        {member.name}
                      </a>
                    </h4>
                    <p className="designation">
                      {member.designation}
                    </p>
                    
                    {/* Social Links */}
                    <div className="social-links !right-[-197px]">
                      <ul>
                        <li>
                          <a href="#0"><i className="fa-brands fa-behance"></i> </a>
                        </li>
                        <li>
                          <a href="#0"><i className="fa-brands fa-facebook-f"></i> </a>
                        </li>
                       <li>
                          <a href="#0"><i className="fa-brands fa-instagram"></i> </a>
                        </li>
                       <li>
                          <a href="#0"><i className="fa-brands fa-x-twitter"></i> </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;