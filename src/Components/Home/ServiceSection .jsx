import { useEffect, useRef } from 'react';
import { FaChartLine, FaLightbulb, FaDollarSign, FaCogs, FaFileInvoice } from 'react-icons/fa';

const ServiceSection = () => {
  const elementsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay') || '.2s';
            setTimeout(() => {
              entry.target.classList.add('opacity-100', 'translate-y-0');
              entry.target.classList.remove('opacity-0', 'translate-y-8');
            }, parseFloat(delay) * 1000);
          }
        });
      },
      { threshold: 0.1 }
    );

    elementsRef.current.forEach((element) => {
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: "flaticon-business-054-graph",
      title: 'Financial Planning',
      description: 'Financial planning is the process of managing your finances to meet your life goals. These goals can include saving',
      delay: '.2s'
    },
    {
      icon: "flaticon-business-013-idea",
      title: 'Operational Optimize',
      description: 'Operational optimization is the process of improving the efficiency, effectiveness, and performance of an organization\'s',
      delay: '.4s'
    },
    {
      icon: "flaticon-business-011-dollar",
      title: 'Marketing Strategy',
      description: 'A marketing strategy is a long-term plan that outlines how a business will promote its good products or services',
      delay: '.6s'
    },
    {
      icon: "flaticon-business-030-settings",
      title: 'Risk Management',
      description: 'Risk management is the process of identifying assessing and controlling to organization\'s capital earnings operations',
      delay: '.8s'
    },
    {
      icon: "flaticon-business-057-file",
      title: 'Account & Audit',
      description: 'Accounting refers to the systematic recording reporting and analysis of financial transactions ',
      delay: '1s'
    }
  ];

  return (
    <section className="service-section-four pb-24 bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      <div className="service-wrapper">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Title Section */}
            <div className="lg:col-span-1">
              <div
                ref={el => elementsRef.current[0] = el}
                className="sec-title mb-40"
                data-wow-delay=".2s"
              >
                <h6 className="sub-title fadeInUp animated">
                  <span className="triangle triangle1"></span>
                  <span className="triangle triangle2 " style={{ animationDelay: '1s' }}></span>
                  Our Services
                </h6>

                <h2 className="title wow fadeInUp mb-30 animated" data-wow-delay=".2s" >
                  Delivering the Best Marketing Solutions
                </h2>

                <div className="hero-button fadeInUp animated">
                  <a
                    href="page-contact.html"
                    className="theme-btn btn-style-two"
                  >
                    <span>All Services</span>
                    <i className="icon flaticon-finance-arrow-right-svgrepo-com1-2" style={{position:'absolute', right:"5px"}}>
                    </i>
                  </a>
                </div>
              </div>
            </div>

            {/* Services Grid */}
            {services.map((service, index) => (
              <div
                key={index}
                ref={el => elementsRef.current[index + 1] = el}
                className="opacity-0 translate-y-8 transition-all duration-1000"
                data-wow-delay={service.delay}
                style={{ transitionDelay: service.delay }}
              >
                <div className="service-block-four ">
                  <div className="relative z-10">
                    <div className="icon mb-6">
                      <div className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300">
                        <i class={service.icon}></i>
                      
                      </div>
                    </div>

                    <div className="content">
                      <h3 className="title text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                        <a href="page-service-details.html" className="hover:underline">
                          {service.title}
                        </a>
                      </h3>

                      <p className="text text-gray-600 leading-relaxed mb-6">
                        {service.description}
                      </p>

                      <a
                        href="page-service-details.html"
                        className="link-btn">
                        Read More
                        <i className="icon ml-2 group-hover:translate-x-1 transition-transform duration-300">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;