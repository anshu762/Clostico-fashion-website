import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiSparkles, HiHeart, HiLightningBolt } from 'react-icons/hi';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const stats = [
    { 
      number: '10K+', 
      label: 'Fashion Enthusiasts',
      icon: <HiSparkles />,
      color: '#FF10F0'
    },
    { 
      number: '50K+', 
      label: 'Virtual Try-Ons',
      icon: <HiLightningBolt />,
      color: '#00F0FF'
    },
    { 
      number: '24/7', 
      label: 'AI Styling Support',
      icon: <HiHeart />,
      color: '#D4AF37'
    },
  ];

  // Animation variants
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

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const statVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'backOut',
      },
    },
  };

  return (
    <section 
      id="about"
      className="relative min-h-screen py-20 md:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#0A0A0A] via-[#2C2C2C] to-[#0A0A0A] flex items-center justify-center overflow-hidden"
      ref={ref}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#FF10F0] to-[#00F0FF] blur-[100px]"
        />
      </div>

      {/* Secondary Background Glow */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-[#D4AF37] rounded-full blur-[120px] opacity-10 pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-[#FF10F0] rounded-full blur-[120px] opacity-10 pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="relative z-10 max-w-6xl mx-auto text-center"
      >
        {/* Decorative Top Element */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center mb-8"
        >
          <div className="h-1 w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent rounded-full" />
        </motion.div>

        {/* Main Headline */}
        <motion.h2
          variants={itemVariants}
          className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-8 leading-tight px-4"
        >
          <span className="block text-white mb-2">
            Clostico isn't a platform.
          </span>
          <span className="block bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(212,175,55,0.3)]">
            It's the future of style.
          </span>
        </motion.h2>

        {/* Brand Manifesto */}
        <motion.div
          variants={itemVariants}
          className="max-w-4xl mx-auto mb-16 md:mb-20 px-4"
        >
          <p className="font-montserrat text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 leading-relaxed mb-6">
            We're redefining{' '}
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="inline-block text-[#FF10F0] font-semibold cursor-default"
            >
              fashion
            </motion.span>{' '}
            through{' '}
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="inline-block text-[#00F0FF] font-semibold cursor-default"
            >
              AI
            </motion.span>
            , creating an ecosystem where{' '}
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="inline-block text-[#D4AF37] font-semibold cursor-default"
            >
              creativity
            </motion.span>
            ,{' '}
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="inline-block text-[#FF10F0] font-semibold cursor-default"
            >
              technology
            </motion.span>
            , and{' '}
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="inline-block text-[#D4AF37] font-semibold cursor-default"
            >
              luxury
            </motion.span>{' '}
            converge.
          </p>
          <p className="font-montserrat text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed">
            From virtual try-ons that bring your wardrobe to life, to an AI stylist who
            understands your unique aesthetic, Clostico empowers you to explore, express,
            and elevate your style like never before.
          </p>
        </motion.div>

        {/* Decorative Divider */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center mb-12 md:mb-16"
        >
          <div className="h-px w-48 md:w-64 bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />
        </motion.div>

        {/* Stats Row */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 lg:gap-16 px-4"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={statVariants}
              whileHover={{ 
                scale: 1.1,
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="group relative cursor-default"
            >
              {/* Background Glow on Hover */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 rounded-2xl blur-xl"
                style={{ backgroundColor: `${stat.color}20` }}
              />

              {/* Content */}
              <div className="relative bg-[#2C2C2C]/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-[#D4AF37]/20 group-hover:border-[#D4AF37]/50 transition-all duration-300">
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                  className="flex justify-center mb-4"
                  style={{ color: stat.color }}
                >
                  <div className="text-3xl md:text-4xl">
                    {stat.icon}
                  </div>
                </motion.div>

                {/* Number */}
                <div className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>

                {/* Label */}
                <div className="font-montserrat text-sm sm:text-base md:text-lg text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {stat.label}
                </div>

                {/* Decorative Bottom Line */}
                <div className="mt-4 h-1 w-0 group-hover:w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent transition-all duration-500 mx-auto rounded-full" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-16 md:mt-20"
        >
          <p className="font-playfair text-lg sm:text-xl md:text-2xl italic text-gray-500 max-w-3xl mx-auto px-4">
            "Where every user is the designer, stylist, and star of their own fashion story."
          </p>
        </motion.div>

        {/* Decorative Corner Elements */}
        <div className="absolute top-8 left-8 w-20 h-20 border-t border-l border-[#D4AF37]/20 pointer-events-none hidden md:block" />
        <div className="absolute bottom-8 right-8 w-20 h-20 border-b border-r border-[#D4AF37]/20 pointer-events-none hidden md:block" />
      </motion.div>
    </section>
  );
};

export default About;
