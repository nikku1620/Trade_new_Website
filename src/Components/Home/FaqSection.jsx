import React, { useState } from 'react';

const FaqSection = () => {
  const [activeAccordion, setActiveAccordion] = useState(0);

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const faqItems = [
    {
      question: "Financial consultants handle conflicts?",
      answer: "everyone with high and useful reward for his/her trading, purchase and investment. Our goal is to make the",
      delay: "0s"
    },
    {
      question: "Errors with financial consequences in tax ?",
      answer: "everyone with high and useful reward for his/her trading, purchase and investment. Our goal is to make the",
      delay: ".2s"
    },
    {
      question: "Prevention of damage of almost € 43,000?",
      answer: "everyone with high and useful reward for his/her trading, purchase and investment. Our goal is to make the",
      delay: ".4s"
    },
    {
      question: "Bad experience with financial service providers?",
      answer: "everyone with high and useful reward for his/her trading, purchase and investment. Our goal is to make the",
      delay: ".6s"
    },
    {
      question: "Monthly insurance rates far too high ?",
      answer: "everyone with high and useful reward for his/her trading, purchase and investment. Our goal is to make the",
      delay: ".8s"
    }
  ];

  return (
    <section 
      className="faq-section fix section-padding section-bg bg-cover"
      style={{ backgroundImage: "url('/assets/images/home-1/faq/faq-shape.jpg')" }}
    >
      <div className="auto-container">
        <div className="row flex flex-wrap -mx-4 justify-between items-center">
          <div className="col-xl-5 col-lg-6">
            <div className="faq-left-items-1">
              <div className="sec-title mb-0">
                <h6 className="sub-title fadeInUp">
                  <span className="triangle triangle1"></span>
                  <span className="triangle triangle2"></span>
                  FAQ'S
                </h6>
                <h2 className="fadeInUp animated" data-wow-delay=".2s">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="faq-image">
                <img 
                  src="/assets/images/home-1/faq/faq-image.jpg" 
                  alt="FAQ" 
                  className="img-custom-anim-left"
                />
                <div className="shape-1 float-bob-y">
                  <img 
                    src="/assets/images/home-1/faq/shape-01.png" 
                    alt="shape" 
                  />
                </div>
                <div className="shape-2 float-bob-x">
                  <img 
                    src="/assets/images/home-1/faq/shape-02.png" 
                    alt="shape" 
                  />
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-xl-6 col-lg-6">
            <div className="faq-content-1">
              <ul className="accordion-box">
                {faqItems.map((item, index) => (
                  <li 
                    key={index}
                    className={`accordion block fadeInUp${
                      activeAccordion === index ? 'active-block shadow-lg' : ''
                    }`}
                    data-wow-delay={item.delay}
                  >
                    <div 
                      className="acc-btn " 
                      onClick={() => toggleAccordion(index)}
                    >
                      <span>
                        {item.question}
                      </span>
                       <div class="icon fa fa-plus"></div>
                    </div>
                    <div 
                      className={`acc-content overflow-hidden transition-all duration-300 ${
                        activeAccordion === index ? 'current max-h-96' : 'max-h-0'
                      }`}
                    >
                      <div className="content">
                        <div className="text">
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;