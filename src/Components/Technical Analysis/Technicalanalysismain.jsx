import React from 'react';
import TechnicalAnalysisDashboard from './TechnicalAnalysisDashboard';
import PriceActionZonesGuide from './PriceActionZonesGuide';
import TechnicalAnalysisChecklist from './TechnicalAnalysisChecklist ';


function TechnicalAnalysisMain() {
  return (
    <div className="font-sans bg-white text-gray-900">
      <TechnicalAnalysisDashboard />
      <PriceActionZonesGuide />
      <TechnicalAnalysisChecklist />
    </div>
  );
}

export default TechnicalAnalysisMain;