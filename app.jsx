import React from "react";
import Hero from "./sections/hero";
import ShowcaseSection from "./sections/ShowcaseSection";
import Navbar from "./components/Navbar";
import FeatureCards from "./sections/FeatureCards";
import ExperienceSections from "./sections/ExperienceSections";
import TechStack from "./sections/TechStack";
import Testimonials from "./sections/Testimonials";
import ContactSection from "./sections/ContactSection";
import Footer from "./sections/Footer";

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <ShowcaseSection />
      <FeatureCards />
      <ExperienceSections />
      <TechStack />
      <Testimonials />
      <ContactSection />
      <Footer />
    </>
  );
};

export default App;
