import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/custom-components/home/Hero.jsx';
import TryOn from '../components/custom-components/home/TryOn.jsx';
import Stylist from '../components/custom-components/home/Stylist.jsx';
import Wardrobe from '../components/custom-components/home/Wardrobe.jsx';
import Community from '../components/custom-components/home/Community.jsx';
import About from '../components/custom-components/home/About.jsx';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Hero />
      <TryOn />
      <Stylist />
      <Wardrobe />
      <Community />
      <About />
    </div>
  );
};

export default HomePage;
