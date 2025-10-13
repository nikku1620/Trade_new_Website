import { useEffect, useRef } from 'react';

const CounterSection = () => {
  const countersRef = useRef([]);

  useEffect(() => {
    const animateCounter = (element, target, duration) => {
      const start = 0;
      const increment = target / (duration / 16); // 60fps
      let current = start;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          element.textContent = target;
          clearInterval(timer);
        } else {
          element.textContent = Math.floor(current);
        }
      }, 16);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const counterElement = entry.target.querySelector('.count-text');
            const target = parseInt(counterElement.getAttribute('data-stop'));
            animateCounter(counterElement, target, 2000);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    countersRef.current.forEach((counter) => {
      if (counter) observer.observe(counter);
    });

    return () => {
      countersRef.current.forEach((counter) => {
        if (counter) observer.unobserve(counter);
      });
    };
  }, []);

  const counterData = [
    { number: 1, suffix: 'M', text: 'Worldwide business Grow', delay: '00ms' },
    { number: 12, suffix: 'K+', text: 'Satisfied Clients', delay: '200ms' },
    { number: 119, suffix: 'M', text: 'Countries Served', delay: '300ms' },
    { number: 33, suffix: '', text: 'Award winning contest', delay: '400ms' }
  ];

  return (
    <section className="bg-gray-50 counter-section section-padding">
      <div className="auto-container">
        <div className="flex justify-center items-center">
          {counterData.map((item, index) => (
            <div key={index} className="flex items-center ">
              <div 
                ref={el => countersRef.current[index] = el}
                className="bounceInUp text-center px-8 py-8 "
                style={{ 
                  animationDelay: item.delay,
                  animationDuration: '1500ms'
                }}
              >
                <div className="counter-box-one bounceInUp">
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
                    <span 
                      className="count-text" 
                      data-stop={item.number}
                    >
                      0
                    </span>
                    {item.suffix}
                  </h2>
                  <p className="text-gray-600 text-sm md:text-base">{item.text}</p>
                </div>
              </div>
              
              {/* Separator - hidden on mobile, shown on medium screens and up */}
              {index < counterData.length - 1 && (
                <div className="hidden md:block w-px h-16 bg-gray-300 mx-4"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CounterSection;