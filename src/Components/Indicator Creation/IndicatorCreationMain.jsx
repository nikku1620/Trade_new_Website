import React from 'react';
import IndicatorCreationEducation from './IndicatorCreationEducation';
import CustomIndicatorDesign from './CustomIndicatorDesign';
import AdvancedIndicatorStrategies from './AdvancedIndicatorStrategies';

function IndicatorCreationMain() {
  return (
    <div className="font-sans bg-white text-gray-900">
      <IndicatorCreationEducation />
      <CustomIndicatorDesign />
      <AdvancedIndicatorStrategies/>

    </div>
  );
}

export default IndicatorCreationMain;