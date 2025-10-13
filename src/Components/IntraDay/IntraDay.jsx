// components/ContactSection.jsx
import { useEffect } from 'react';
import GrowthSection from './GrowthSection';
import FinanceServices from './FinanceServices';
import AboutSectionThree from './AboutSectionThree ';


const IntraDay = () => {
  useEffect(() => {
    // Initialize Wow.js animations (you'll need to install wow.js)
    if (typeof window !== 'undefined') {
      const WOW = require('wow.js');
      new WOW().init();
    }
  }, []);

  return (
    <div>
      <AboutSectionThree/>
   <GrowthSection/>
      <FinanceServices/>

   </div>
  );
};

export default IntraDay;