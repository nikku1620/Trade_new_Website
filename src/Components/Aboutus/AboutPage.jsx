// components/AboutPage.jsx
import React from 'react';

const AboutPage = () => {
  return (
    <>
      {/* Page Title Section */}
      <section className="relative py-20 bg-cover bg-center" style={{ backgroundImage: 'url(/images/inner/page-title-bg.jpg)' }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <ul className="flex items-center space-x-2 text-white mb-4">
              <li><a href="/" className="hover:text-blue-400 transition">Home</a></li>
              <li><span className="mx-2">›</span></li>
              <li>About</li>
            </ul>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">About Us</h1>
          </div>
        </div>
      </section>

      {/* About Content Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Image */}
            <div className="relative">
              <img 
                src="/images/inner/about-us.jpg" 
                alt="About Us" 
                className="rounded-lg shadow-lg w-full"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-600 rounded-lg -z-10"></div>
            </div>

            {/* Right Column - Content */}
            <div>
              <div className="mb-6">
                <span className="text-blue-600 font-semibold flex items-center">
                  <span className="w-4 h-4 bg-blue-600 mr-2"></span>
                  ABOUT OUR COMPANY
                </span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                We Provide The Best Business Consulting Service
              </h2>
              
              <p className="text-gray-600 mb-6">
                We are a leading business consulting firm dedicated to helping organizations 
                achieve their strategic goals and maximize their potential. With years of 
                experience and a team of expert consultants.
              </p>
              
              <p className="text-gray-600 mb-8">
                Our approach combines innovative strategies with practical solutions to drive 
                sustainable growth and profitability for our clients across various industries.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">25+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                  <div className="text-gray-600">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
                  <div className="text-gray-600">Client Satisfaction</div>
                </div>
              </div>

              {/* CTA Button */}
              <a 
                href="/contact" 
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded hover:bg-blue-700 transition duration-300"
              >
                Get Free Consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Mission & Vision</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We are committed to delivering exceptional value and driving meaningful change 
              for our clients and their stakeholders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission Card */}
            <div className="bg-gray-50 p-8 rounded-lg shadow-sm hover:shadow-md transition duration-300">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To empower businesses with innovative consulting solutions that drive growth, 
                enhance efficiency, and create sustainable competitive advantages in an 
                ever-evolving market landscape.
              </p>
            </div>

            {/* Vision Card */}
            <div className="bg-gray-50 p-8 rounded-lg shadow-sm hover:shadow-md transition duration-300">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-600">
                To be the most trusted and respected business consulting partner globally, 
                recognized for our commitment to excellence, integrity, and transformative 
                impact on our clients' success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Experts</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our team of experienced professionals brings diverse expertise and a shared 
              commitment to delivering exceptional results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Team Member 1 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition duration-300">
              <img src="/images/team/team-1.jpg" alt="Team Member" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="font-bold text-lg mb-1">Alen Hispro</h3>
                <p className="text-blue-600 mb-4">Chief Attorney</p>
                <p className="text-gray-600 text-sm">
                  Expert in business strategy with over 15 years of experience.
                </p>
              </div>
            </div>

            {/* Team Member 2 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition duration-300">
              <img src="/images/team/team-2.jpg" alt="Team Member" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="font-bold text-lg mb-1">Sarah Johnson</h3>
                <p className="text-blue-600 mb-4">Financial Advisor</p>
                <p className="text-gray-600 text-sm">
                  Specializes in financial planning and investment strategies.
                </p>
              </div>
            </div>

            {/* Team Member 3 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition duration-300">
              <img src="/images/team/team-3.jpg" alt="Team Member" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="font-bold text-lg mb-1">Michael Chen</h3>
                <p className="text-blue-600 mb-4">Business Consultant</p>
                <p className="text-gray-600 text-sm">
                  Focuses on operational efficiency and process optimization.
                </p>
              </div>
            </div>

            {/* Team Member 4 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition duration-300">
              <img src="/images/team/team-4.jpg" alt="Team Member" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="font-bold text-lg mb-1">Emma Wilson</h3>
                <p className="text-blue-600 mb-4">Marketing Director</p>
                <p className="text-gray-600 text-sm">
                  Expert in digital marketing and brand development strategies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Let's discuss how our consulting services can help you achieve your business goals.
          </p>
          <a 
            href="/contact" 
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300"
          >
            Get Started Now
          </a>
        </div>
      </section>
    </>
  );
};

export default AboutPage;