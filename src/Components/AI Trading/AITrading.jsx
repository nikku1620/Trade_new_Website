// components/ContactSection.jsx
import { useEffect } from 'react';
import FinanceServices from './FinanceServices';
import AboutSectionThree from './AboutSectionThree ';
import AlgoStrategies from './AlgoStrategies';


const AITrading = () => {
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
   <AlgoStrategies/>
      <FinanceServices/>

   </div>
  );
};

export default AITrading;