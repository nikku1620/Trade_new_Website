// pages/AboutUs.jsx
import React from 'react';
import ContactForm from './ContactForm';
import AboutPage from './AboutPage';

const Aboutusmain = () => {
  return (
    <div className="min-h-screen flex flex-col">
       <div className="font-sans bg-white text-gray-900">
                  <AboutPage />
                  <ContactForm />
              </div>
    </div>
  );
};

export default Aboutusmain;