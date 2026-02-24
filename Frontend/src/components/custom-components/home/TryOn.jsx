import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiSparkles, HiEye, HiHeart, HiCamera } from 'react-icons/hi';

const TryOn = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [hoveredCard, setHoveredCard] = useState(null);
  const [likedLooks, setLikedLooks] = useState({});

  const looks = [
    { 
      id: 1, 
      title: 'Look 1', 
      description: 'Avant-garde evening elegance',
      gradient: 'from-purple-900/40 via-[#2C2C2C] to-pink-900/40',
      accent: '#FF10F0',
      icon: '✨',
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=600&fit=crop&q=80',
      category: 'Evening Wear'
    },
    { 
      id: 2, 
      title: 'Look 2', 
      description: 'Street style fusion',
      gradient: 'from-cyan-900/40 via-[#2C2C2C] to-blue-900/40',
      accent: '#00F0FF',
      icon: '🚀',
      image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=600&fit=crop&q=80',
      category: 'Street Style'
    },
    { 
      id: 3, 
      title: 'Look 3', 
      description: 'Neo-luxury casual',
      gradient: 'from-amber-900/40 via-[#2C2C2C] to-yellow-900/40',
      accent: '#D4AF37',
      icon: '💎',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=600&fit=crop&q=80',
      category: 'Casual Luxury'
    },
  ];

  const handleLike = (lookId) => {
    setLikedLooks(prev => ({
      ...prev,
      [lookId]: !prev[lookId]
    }));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section 
      id="tryon"
      className="relative py-20 md:py-32 px-4 sm:px-6 bg-[#0A0A0A] overflow-hidden"
      ref={ref}
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-20 w-72 h-72 bg-[#FF10F0] rounded-full blur-[120px] opacity-20" />
        <div className="absolute bottom-1/4 left-20 w-72 h-72 bg-[#00F0FF] rounded-full blur-[120px] opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#D4AF37] rounded-full blur-[150px] opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-12 md:mb-16"
        >
          {/* Decorative Top Element */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={inView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
            transition={{ duration: 0.6, type: 'spring' }}
            className="flex justify-center mb-6"
          >
            <HiSparkles className="text-5xl md:text-6xl text-[#D4AF37] drop-shadow-[0_0_20px_rgba(212,175,55,0.8)]" />
          </motion.div>

          <h2 className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] bg-clip-text text-transparent">
            AI Virtual Try-On
          </h2>
          <p className="font-montserrat text-lg sm:text-xl md:text-2xl text-gray-400">
            See Yourself in{' '}
            <span className="text-[#FF10F0] font-semibold">Tomorrow's Fashion</span>
          </p>

          {/* Decorative Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mx-auto mt-6 h-1 w-32 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent rounded-full"
          />
        </motion.div>

        {/* Try-On Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16"
        >
          {looks.map((look, index) => (
            <motion.div
              key={look.id}
              variants={cardVariants}
              onHoverStart={() => setHoveredCard(look.id)}
              onHoverEnd={() => setHoveredCard(null)}
              whileHover={{ 
                scale: 1.05,
                y: -15,
                rotateY: 5,
                transition: { duration: 0.4 }
              }}
              className="group relative bg-[#2C2C2C]/50 backdrop-blur-sm rounded-2xl overflow-hidden border-2 border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all duration-300 cursor-pointer perspective-1000"
              style={{
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Hover Glow Effect */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredCard === look.id ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 rounded-2xl blur-xl pointer-events-none z-0"
                style={{ 
                  backgroundColor: `${look.accent}20`,
                  boxShadow: `0 0 60px ${look.accent}40`
                }}
              />

              {/* Like Button */}
              <motion.button
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handleLike(look.id)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 backdrop-blur-md 
                         flex items-center justify-center border border-white/20 transition-all duration-300 hover:bg-black/80"
                style={{
                  backgroundColor: likedLooks[look.id] ? `${look.accent}60` : 'rgba(0,0,0,0.7)',
                }}
              >
                <motion.div
                  animate={likedLooks[look.id] ? { scale: [1, 1.3, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <HiHeart 
                    className={`w-6 h-6 ${likedLooks[look.id] ? 'fill-current' : ''}`}
                    style={{ color: likedLooks[look.id] ? look.accent : '#fff' }}
                  />
                </motion.div>
              </motion.button>

              {/* Category Badge */}
              <div className="absolute top-4 left-4 z-20">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20"
                >
                  <span className="text-xs font-montserrat text-white">{look.category}</span>
                </motion.div>
              </div>

              {/* Fashion Outfit Image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                {/* Background Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${look.gradient} z-10 mix-blend-overlay`} />
                
                {/* Actual Fashion Image */}
                <motion.img
                  src={look.image}
                  alt={look.title}
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={inView ? { scale: 1, opacity: 1 } : { scale: 1.2, opacity: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  whileHover={{ scale: 1.1 }}
                />

                {/* Dark Overlay for Better Text Visibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />

                {/* Animated Shimmer Effect */}
                <motion.div
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                  className="absolute inset-0 z-20 pointer-events-none"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${look.accent}20, transparent)`,
                    transform: 'skewX(-20deg)',
                  }}
                />

                {/* Hover Overlay with Try On Button */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredCard === look.id ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-30"
                >
                  <motion.button
                    initial={{ scale: 0, rotate: -180 }}
                    animate={hoveredCard === look.id ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="px-6 py-3 rounded-full font-montserrat font-semibold text-white
                             border-2 transition-all duration-300 flex items-center gap-2"
                    style={{
                      backgroundColor: `${look.accent}40`,
                      borderColor: look.accent,
                      boxShadow: `0 0 20px ${look.accent}60`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = `${look.accent}60`;
                      e.currentTarget.style.boxShadow = `0 0 30px ${look.accent}80`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = `${look.accent}40`;
                      e.currentTarget.style.boxShadow = `0 0 20px ${look.accent}60`;
                    }}
                  >
                    <HiCamera className="w-5 h-5" />
                    Try This Look
                  </motion.button>
                </motion.div>

                {/* Floating Particles on Hover */}
                {hoveredCard === look.id && (
                  <>
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ 
                          x: Math.random() * 300 - 150, 
                          y: 400,
                          opacity: 0,
                          scale: 0
                        }}
                        animate={{
                          y: -100,
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0],
                        }}
                        transition={{
                          duration: 2 + Math.random(),
                          delay: i * 0.15,
                          repeat: Infinity,
                        }}
                        className="absolute w-2 h-2 rounded-full z-20"
                        style={{ backgroundColor: look.accent }}
                      />
                    ))}
                  </>
                )}

                {/* Corner Icon */}
                <div className="absolute bottom-4 right-4 text-4xl z-20 drop-shadow-lg">
                  {look.icon}
                </div>
              </div>

              {/* Card Content */}
              <div className="relative p-5 md:p-6 border-t-2 transition-colors duration-300 bg-gradient-to-b from-[#2C2C2C]/80 to-[#0A0A0A]/80 backdrop-blur-sm"
                   style={{ borderColor: hoveredCard === look.id ? look.accent : 'rgba(212, 175, 55, 0.2)' }}>
                <h3 
                  className="font-playfair text-xl md:text-2xl font-bold mb-2 transition-colors duration-300"
                  style={{ color: hoveredCard === look.id ? look.accent : '#FF10F0' }}
                >
                  {look.title}
                </h3>
                <p className="font-montserrat text-sm text-gray-400 mb-4 group-hover:text-gray-300 transition-colors duration-300">
                  {look.description}
                </p>

                {/* Stats Row */}
                <div className="flex items-center gap-4 mb-4 text-xs font-montserrat text-gray-500">
                  <span className="flex items-center gap-1">
                    <HiHeart className="w-4 h-4" />
                    {Math.floor(Math.random() * 500 + 100)}
                  </span>
                  <span className="flex items-center gap-1">
                    <HiEye className="w-4 h-4" />
                    {Math.floor(Math.random() * 1000 + 500)}
                  </span>
                </div>

                {/* Quick Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: hoveredCard === look.id ? 1 : 0, y: hoveredCard === look.id ? 0 : 10 }}
                  transition={{ duration: 0.3 }}
                  className="flex gap-2"
                >
                  <button 
                    className="flex-1 px-4 py-2.5 rounded-full font-montserrat text-sm font-semibold
                             transition-all duration-300 border-2"
                    style={{
                      backgroundColor: `${look.accent}20`,
                      borderColor: `${look.accent}40`,
                      color: look.accent,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = `${look.accent}40`;
                      e.currentTarget.style.boxShadow = `0 0 20px ${look.accent}40`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = `${look.accent}20`;
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    Try On
                  </button>
                  <button className="px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border-2 border-white/10 
                                   text-white text-sm font-montserrat font-semibold transition-all duration-300 hover:border-white/20">
                    Save
                  </button>
                </motion.div>

                {/* Bottom Accent Line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: hoveredCard === look.id ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute bottom-0 left-0 h-1 w-full rounded-full origin-left"
                  style={{
                    background: `linear-gradient(to right, transparent, ${look.accent}, transparent)`,
                  }}
                />
              </div>

              {/* 3D Shadow Effect */}
              <div className="absolute inset-0 pointer-events-none rounded-2xl"
                   style={{
                     boxShadow: hoveredCard === look.id 
                       ? `0 25px 50px -12px ${look.accent}60` 
                       : 'none',
                   }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center"
        >
          <motion.button
            whileHover={{ 
              scale: 1.05, 
              boxShadow: '0 0 40px rgba(128, 0, 32, 0.8), 0 0 80px rgba(255, 16, 240, 0.4)' 
            }}
            whileTap={{ scale: 0.95 }}
            className="relative group px-8 md:px-12 py-4 md:py-5 rounded-full font-montserrat text-base md:text-lg font-bold 
                     bg-gradient-to-r from-[#800020] to-[#722F37] text-white overflow-hidden
                     shadow-lg shadow-[#FF10F0]/50 transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              <HiSparkles className="text-xl" />
              Start Virtual Try-On
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#722F37] to-[#800020]"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.4 }}
            />
          </motion.button>

          {/* Secondary Text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="mt-4 font-montserrat text-sm text-gray-500"
          >
            Experience AI-powered fashion visualization in real-time
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default TryOn;
