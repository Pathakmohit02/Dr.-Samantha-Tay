import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Footer from "../components/Footer";
import ContactPage from "../components/ContactPage"; 
import OurServices from "../components/OurServices";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <ContactPage />
      <Services />
      <OurServices />
      <Footer />
    </>
  );
};

export default Home;
