import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';

const LandingPage = () => {
  return (
    <>
      <Header />
      <Hero />
      <Services />
      <Portfolio />
      <Footer />
    </>
  );
};

export default LandingPage;
