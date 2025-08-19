import React from 'react';
import HeroSection from '../components/HeroSection';
import PremiumTemplate from '../components/PremiumTemplate';
import PopularTemplate from '../components/PopularTemplate';
import LatestTemplate from '../components/LatestTemplate';


const Home = () => {

  return (
    <>
      <HeroSection />
      <PremiumTemplate />
      <PopularTemplate />
      <LatestTemplate />
    </>
  );
};

export default Home;


