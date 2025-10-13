import logo from './logo.svg';
import './App.css';
import Home from './Components/Home/Home';
import Options from "./Components/Options/Options"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from './Components/Home/Header';
import ContactUs from './Components/ContactUs/ContactUs';
import Footer from './Components/Home/Footer';
import IntraDay from './Components/IntraDay/IntraDay';

function App() {
  return (
     <Router>
      <Header />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/options" element={<Options />} />
        
           <Route path="/IntraDay" element={<IntraDay />} />
           <Route path="/contactus" element={<ContactUs />} />
        
       </Routes>
       <Footer/>
    </Router>
  );
}

export default App;
