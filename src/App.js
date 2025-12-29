import './App.css';
import Home from './Components/Home/Home';
import Options from "./Components/Options/Options"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from './Components/Home/Header';
import ContactUs from './Components/ContactUs/ContactUs';
import Footer from './Components/Home/Footer';
import AITrading from './Components/AI Trading/AITrading';
import GeopoliticalMain from './Components/GeoPoliticalEffect/GeopoliticalMain';
import TechnicalAnalysisMain from './Components/Technical Analysis/Technicalanalysismain';
import FundamentalAnalysisMain from './Components/Fundamental Analysis/FundamentalAnalysisMain';
import IndicatorCreationMain from './Components/Indicator Creation/IndicatorCreationMain';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/options" element={<Options />} />
        <Route path="/FundamentalAnalysisMain" element={<FundamentalAnalysisMain />} />
        <Route path="/IndicatorCreationMain" element={<IndicatorCreationMain />} />
        <Route path="/TechnicalAnalysisMain" element={<TechnicalAnalysisMain />} />
        <Route path="/AITrading" element={<AITrading />} />
        <Route path="/GeopoliticalMain" element={<GeopoliticalMain />} />
        <Route path="/contactus" element={<ContactUs />} />

      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
