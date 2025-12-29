import React from 'react';
import FinancialStatementsEducation from './FinancialStatementsEducation';
import FinancialRatiosEducation from './FinancialRatiosEducation';
import StockScreenerEducation from './StockScreenerEducation';

function FundamentalAnalysisEducationMain() {
  return (
    <div className="font-sans bg-white text-gray-900">
      <FinancialStatementsEducation />
      <FinancialRatiosEducation />
      <StockScreenerEducation />
    </div>
  );
}

export default FundamentalAnalysisEducationMain;