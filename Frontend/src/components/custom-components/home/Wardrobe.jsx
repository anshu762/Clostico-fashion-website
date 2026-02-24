import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiFolder, HiPlus, HiSearch, HiChartBar, HiSparkles, HiX } from 'react-icons/hi';

const Wardrobe = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = [
    { 
      name: 'Evening Gowns', 
      count: 24, 
      color: '#800020',
      gradient: 'from-[#800020] to-[#722F37]',
      icon: '👗',
      description: 'Elegant formal wear'
    },
    { 
      name: 'Casual Chic', 
      count: 38, 
      color: '#00F0FF',
      gradient: 'from-[#00F0FF] to-[#0080FF]',
      icon: '👕',
      description: 'Everyday essentials'
    },
    { 
      name: 'Business Formal', 
      count: 16, 
      color: '#D4AF37',
      gradient: 'from-[#D4AF37] to-[#FFD700]',
      icon: '👔',
      description: 'Professional attire'
    },
    { 
      name: 'Streetwear', 
      count: 42, 
      color: '#FF10F0',
      gradient: 'from-[#FF10F0] to-[#FF69B4]',
      icon: '🧥',
      description: 'Urban style collection'
    },
    { 
      name: 'Accessories', 
      count: 67, 
      color: '#00F0FF',
      gradient: 'from-[#00F0FF] to-[#00CED1]',
      icon: '💍',
      description: 'Jewelry & extras'
    },
    { 
      name: 'Footwear', 
      count: 29, 
      color: '#D4AF37',
      gradient: 'from-[#D4AF37] to-[#DAA520]',
      icon: '👠',
      description: 'Shoes & boots'
    },
  ];

  const features = [
    {
      icon: HiSearch,
      title: 'Smart Search',
      description: 'Find any item instantly with AI-powered search',
      color: '#FF10F0',
      emoji: '🔍',
    },
    {
      icon: HiChartBar,
      title: 'Analytics',
      description: 'Track wear patterns and optimize your wardrobe',
      color: '#00F0FF',
      emoji: '📊',
    },
    {
      icon: HiSparkles,
      title: 'Outfit Builder',
      description: 'Create and save complete looks for any occasion',
      color: '#D4AF37',
      emoji: '✨',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  const featureVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section 
      id="wardrobe"
      className="relative py-20 md:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#0A0A0A] via-[#2C2C2C] to-[#0A0A0A] overflow-hidden"
      ref={ref}
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-[#FF10F0] rounded-full blur-[120px] opacity-20" />
        <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-[#00F0FF] rounded-full blur-[120px] opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          {/* Decorative Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={inView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
            transition={{ duration: 0.6, type: 'spring' }}
            className="flex justify-center mb-6"
          >
            <div className="relative">
              <HiSparkles className="text-5xl md:text-6xl text-[#D4AF37] drop-shadow-[0_0_20px_rgba(212,175,55,0.8)]" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-4 border-2 border-dashed border-[#D4AF37]/30 rounded-full"
              />
            </div>
          </motion.div>

          <h2 className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] bg-clip-text text-transparent">
            Digital Closet
          </h2>
          <p className="font-montserrat text-lg sm:text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
            Organize, curate, and manage your wardrobe like{' '}
            <span className="text-[#FF10F0] font-semibold">never before</span>
          </p>

          {/* Decorative Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mx-auto mt-6 h-1 w-32 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent rounded-full"
          />
        </motion.div>

        {/* Wardrobe Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20"
        >
          {categories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              onHoverStart={() => setHoveredCategory(category.name)}
              onHoverEnd={() => setHoveredCategory(null)}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ 
                scale: 1.05,
                y: -10,
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
              className="group relative bg-[#0A0A0A]/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border-2 border-[#2C2C2C] hover:border-[#FF10F0] transition-all duration-300 cursor-pointer overflow-hidden"
            >
              {/* Hover Glow Effect */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredCategory === category.name ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 blur-xl pointer-events-none"
                style={{ backgroundColor: `${category.color}20` }}
              />

              {/* Background Gradient on Hover */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredCategory === category.name ? 0.1 : 0 }}
                transition={{ duration: 0.3 }}
                className={`absolute inset-0 bg-gradient-to-br ${category.gradient} pointer-events-none`}
              />

              <div className="relative z-10">
                {/* Icon Container */}
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className="mb-4 flex items-center gap-3"
                >
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center backdrop-blur-sm border-2 transition-all duration-300"
                    style={{
                      backgroundColor: `${category.color}20`,
                      borderColor: hoveredCategory === category.name ? category.color : `${category.color}30`,
                    }}
                  >
                    <HiFolder 
                      className="w-8 h-8"
                      style={{ color: category.color }}
                    />
                  </div>
                  <span className="text-4xl">{category.icon}</span>
                </motion.div>

                {/* Category Info */}
                <h3 className="font-playfair text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-[#FF10F0] transition-colors duration-300">
                  {category.name}
                </h3>
                <p className="font-montserrat text-sm text-gray-500 mb-3">
                  {category.description}
                </p>
                <div className="flex items-center justify-between">
                  <p className="font-montserrat text-gray-400 text-sm">
                    <span className="text-2xl font-bold" style={{ color: category.color }}>
                      {category.count}
                    </span>{' '}
                    items
                  </p>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: hoveredCategory === category.name ? 1 : 0, x: hoveredCategory === category.name ? 0 : -10 }}
                    transition={{ duration: 0.3 }}
                    className="text-xs font-montserrat text-gray-500"
                  >
                    View →
                  </motion.div>
                </div>

                {/* Bottom Accent Line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: hoveredCategory === category.name ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute bottom-0 left-0 h-1 w-full origin-left"
                  style={{
                    background: `linear-gradient(to right, ${category.color}, transparent)`,
                  }}
                />
              </div>
            </motion.div>
          ))}

          {/* Add Category Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ 
              scale: 1.05,
              y: -10,
              transition: { duration: 0.3 }
            }}
            whileTap={{ scale: 0.98 }}
            className="group bg-[#0A0A0A]/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border-2 border-dashed border-[#D4AF37]/50 hover:border-[#D4AF37] transition-all duration-300 cursor-pointer flex flex-col items-center justify-center text-center min-h-[220px]"
          >
            <motion.div
              whileHover={{ rotate: 90, scale: 1.2 }}
              transition={{ duration: 0.3 }}
              className="w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center mb-4 group-hover:bg-[#D4AF37]/30 transition-colors"
            >
              <HiPlus className="w-8 h-8 text-[#D4AF37]" />
            </motion.div>
            <h3 className="font-playfair text-xl md:text-2xl font-bold text-[#D4AF37] mb-2">
              Add Category
            </h3>
            <p className="font-montserrat text-sm text-gray-500">
              Create a new collection
            </p>
          </motion.div>
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="border-t-2 border-[#D4AF37]/20 pt-12 md:pt-16"
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={featureVariants}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-center group"
              >
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="relative w-20 h-20 mx-auto mb-6"
                >
                  <div 
                    className="w-full h-full rounded-2xl flex items-center justify-center backdrop-blur-sm border-2 transition-all duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor: `${feature.color}20`,
                      borderColor: `${feature.color}40`,
                      boxShadow: `0 0 30px ${feature.color}20`,
                    }}
                  >
                    <feature.icon 
                      className="w-10 h-10"
                      style={{ color: feature.color }}
                    />
                  </div>
                  <span className="absolute -top-2 -right-2 text-3xl">{feature.emoji}</span>
                </motion.div>

                {/* Content */}
                <h3 className="font-playfair text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-[#FF10F0] transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="font-montserrat text-sm md:text-base text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {feature.description}
                </p>

                {/* Decorative Line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.5 }}
                  className="mx-auto mt-4 h-1 w-16 rounded-full origin-center"
                  style={{ backgroundColor: feature.color }}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Category Detail Modal */}
      <AnimatePresence>
        {selectedCategory && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCategory(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-2xl 
                       bg-[#2C2C2C] rounded-3xl shadow-2xl z-50 overflow-hidden border-2"
              style={{ borderColor: selectedCategory.color }}
            >
              {/* Modal Header */}
              <div 
                className="p-6 md:p-8 bg-gradient-to-r"
                style={{
                  background: `linear-gradient(135deg, ${selectedCategory.color}20, ${selectedCategory.color}10)`,
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-5xl">{selectedCategory.icon}</span>
                    <div>
                      <h3 className="font-playfair text-2xl md:text-3xl font-bold text-white">
                        {selectedCategory.name}
                      </h3>
                      <p className="font-montserrat text-sm text-gray-400">
                        {selectedCategory.count} items • {selectedCategory.description}
                      </p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedCategory(null)}
                    className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20"
                  >
                    <HiX className="w-6 h-6 text-white" />
                  </motion.button>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 md:p-8">
                <p className="font-montserrat text-center text-gray-400">
                  Category details and items coming soon...
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Wardrobe;
