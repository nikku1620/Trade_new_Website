// components/ContactSection.jsx
import { useEffect } from 'react';
import ContactSection from './ContactSection';
import Footer from '../Home/Footer';
import ProjectSectionOptimized from './ProjectSectionOptimized';

const ContactUs = () => {
  useEffect(() => {
    // Initialize Wow.js animations (you'll need to install wow.js)
    if (typeof window !== 'undefined') {
      const WOW = require('wow.js');
      new WOW().init();
    }
  }, []);

  return (
    <div>
   <ContactSection/>
   <ProjectSectionOptimized/>
   </div>
  );
};

export default ContactUs;