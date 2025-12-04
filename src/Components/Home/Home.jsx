import react from "react";
import Header from "./Header";
import CounterSection from "./CounterSection ";
import ServiceSection from "./ServiceSection ";
import AboutSection from "./AboutSection";
import HowItWorkSection from "./HowItWorkSection";
import TeamSection from "./TeamSection";
import CaseSection from "./CaseSection";
import TestimonialSection from "./TestimonialSection";
import ContactArea from "./ContactArea";
import PricingSection from "./PricingSection";
import Footer from "./Footer";
import Hero from "./Hero";
import GeopoliticalEffectsDashboard from "../GeoPoliticalEffect/GeopoliticalEffectsDashboard";
import GeopoliticalEffectsAccordion from "../GeoPoliticalEffect/GeopoliticalEffectsAccordion";
import GeopoliticalEffectsGrid from "../GeoPoliticalEffect/GeopoliticalEffectsGrid";

function Home() {
  return (
    <div className="font-sans bg-white text-gray-900">
      {/* <Header /> */}
      <GeopoliticalEffectsGrid/>
      <GeopoliticalEffectsAccordion/>
      <GeopoliticalEffectsDashboard/>
      {/* <Hero />
      <CounterSection/>
      <ServiceSection />
      <AboutSection/>
       <HowItWorkSection />
       <TeamSection/>
       <CaseSection/>
       <TestimonialSection/>
       <ContactArea/>
       <PricingSection/> */}
      {/* <FaqSection/> */}

      {/* <Services />
      <Marquee />
      <About />
      <Projects />
      <WhyChooseUs />
      <Pricing />
      <Testimonials />
      <Benefits />
      <LetsTalk />
      <News />
      */}
    </div>
  );
}

export default Home;
