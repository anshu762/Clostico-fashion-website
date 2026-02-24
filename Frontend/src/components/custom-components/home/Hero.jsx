import React from 'react';
import { motion } from 'framer-motion';
import { HiArrowDown, HiSparkles } from 'react-icons/hi';

const Hero = () => {
  const scrollToNextSection = () => {
    const nextSection = document.querySelector('#tryon');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0A0A] pt-16 md:pt-20">
      {/* ↑ Added pt-16 md:pt-20 to create space for navbar */}
      
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#2C2C2C] to-[#0A0A0A]" />
      
      {/* Animated Gradient Overlay */}
      <motion.div
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle at 30% 50%, #FF10F0 0%, transparent 50%), radial-gradient(circle at 70% 50%, #00F0FF 0%, transparent 50%)',
          backgroundSize: '200% 200%',
        }}
      />

      {/* Floating Particles Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              opacity: 0
            }}
            animate={{
              y: [null, Math.random() * -200 - 100],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'linear',
            }}
            className="absolute w-1 h-1 bg-[#D4AF37] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-6xl mx-auto">
        {/* Sparkle Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: 'backOut' }}
          className="flex justify-center mb-6"
        >
          <HiSparkles className="text-5xl md:text-6xl text-[#D4AF37] drop-shadow-[0_0_20px_rgba(212,175,55,0.8)]" />
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black mb-6 leading-tight"
        >
          <span className="inline-block bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(212,175,55,0.5)]">
            Fashion, Reimagined
          </span>
        </motion.h1>

        {/* Subtitle with gradient */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mb-8"
        >
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">
            Through{' '}
            <span className="inline-block bg-gradient-to-r from-[#FF10F0] via-[#00F0FF] to-[#FF10F0] bg-clip-text text-transparent animate-pulse">
              AI
            </span>
          </h2>
        </motion.div>
        
        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="font-montserrat text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          Step into the future of style with{' '}
          <span className="text-[#FF10F0] font-semibold">AI-powered virtual try-ons</span>,{' '}
          <span className="text-[#00F0FF] font-semibold">personalized styling</span>, and{' '}
          <span className="text-[#D4AF37] font-semibold">digital wardrobe management</span>
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <motion.button
            whileHover={{ 
              scale: 1.05, 
              boxShadow: '0 0 40px rgba(255, 16, 240, 1), 0 0 80px rgba(255, 16, 240, 0.5)' 
            }}
            whileTap={{ scale: 0.95 }}
            className="relative group px-8 sm:px-10 md:px-12 py-4 md:py-5 rounded-full font-montserrat text-base sm:text-lg md:text-xl font-bold 
                     bg-gradient-to-r from-[#FF10F0] via-[#FF10F0] to-[#00F0FF] text-white overflow-hidden
                     shadow-[0_0_30px_rgba(255,16,240,0.6)] transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              Try Clostico
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#00F0FF] to-[#FF10F0]"
              initial={{ x: '100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.4 }}
            />
          </motion.button>
        </motion.div>

        {/* Secondary CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="my-6"
        >
          <button 
            onClick={scrollToNextSection}
            className="font-montserrat text-sm md:text-base text-gray-400 hover:text-[#D4AF37] transition-colors duration-300 underline decoration-dotted underline-offset-4"
          >
            Explore Features
          </button>
        </motion.div>
      </div>

      {/* Decorative Corner Elements */}
      <div className="absolute top-16 md:top-20 left-0 w-32 h-32 md:w-48 md:h-48 border-t-2 border-l-2 border-[#D4AF37]/20 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-32 h-32 md:w-48 md:h-48 border-b-2 border-r-2 border-[#D4AF37]/20 pointer-events-none" />
    </div>
  );
};

export default Hero;
