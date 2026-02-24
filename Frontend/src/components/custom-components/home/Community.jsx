import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiHeart, HiChat, HiShare, HiCheck } from 'react-icons/hi';

const Community = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [likedPosts, setLikedPosts] = useState({});

  const posts = [
    {
      id: 1,
      username: '@fashionista_maya',
      avatar: 'https://i.pravatar.cc/150?img=1',
      caption: 'Stepping into 2080 vibes with this holographic ensemble ✨',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=500&fit=crop&q=80',
      likes: 2847,
      comments: 143,
      verified: true,
      timestamp: '2 hours ago',
    },
    {
      id: 2,
      username: '@style_chronicles',
      avatar: 'https://i.pravatar.cc/150?img=5',
      caption: 'When AI meets haute couture. The future is NOW 🚀',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&h=500&fit=crop&q=80',
      likes: 3921,
      comments: 287,
      verified: true,
      timestamp: '5 hours ago',
    },
    {
      id: 3,
      username: '@neo_elegance',
      avatar: 'https://i.pravatar.cc/150?img=9',
      caption: 'Virtual try-on made me fall in love with fashion again 💜',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&h=500&fit=crop&q=80',
      likes: 1654,
      comments: 89,
      verified: false,
      timestamp: '8 hours ago',
    },
    {
      id: 4,
      username: '@runway_rebel',
      avatar: 'https://i.pravatar.cc/150?img=12',
      caption: 'Mixing vintage aesthetics with AI predictions = perfection',
      image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500&h=500&fit=crop&q=80',
      likes: 4102,
      comments: 312,
      verified: true,
      timestamp: '12 hours ago',
    },
    {
      id: 5,
      username: '@digital_diva',
      avatar: 'https://i.pravatar.cc/150?img=16',
      caption: 'My digital wardrobe is literally a work of art now',
      image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&h=500&fit=crop&q=80',
      likes: 2341,
      comments: 156,
      verified: false,
      timestamp: '1 day ago',
    },
    {
      id: 6,
      username: '@future_fashion',
      avatar: 'https://i.pravatar.cc/150?img=20',
      caption: 'StyleBot just created the outfit of my dreams! 🎨',
      image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=500&h=500&fit=crop&q=80',
      likes: 3187,
      comments: 221,
      verified: true,
      timestamp: '2 days ago',
    },
  ];

  const handleLike = (postId) => {
    setLikedPosts(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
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
      id="community"
      className="py-20 md:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#2C2C2C] via-[#0A0A0A] to-[#0A0A0A] relative overflow-hidden"
      ref={ref}
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-[#FF10F0] rounded-full blur-[120px] opacity-10" />
        <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-[#00F0FF] rounded-full blur-[120px] opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.5, type: 'spring' }}
            className="inline-block mb-4"
          >
            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent rounded-full" />
          </motion.div>

          <h2 className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] bg-clip-text text-transparent">
            Join the Runway
          </h2>
          <p className="font-montserrat text-lg sm:text-xl md:text-2xl text-gray-400">
            Fashion Week Energy, Every Day
          </p>
        </motion.div>

        {/* Posts Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16"
        >
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.03,
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-[#D4AF37]/20 hover:border-[#FF10F0]/50 transition-all duration-300 cursor-pointer"
            >
              {/* Hover Glow Effect */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-gradient-to-br from-[#FF10F0]/10 to-[#00F0FF]/10 pointer-events-none z-0"
              />

              {/* User Header */}
              <div className="relative p-4 flex items-center gap-3 border-b border-white/5 bg-black/20 backdrop-blur-sm">
                <div className="relative">
                  <img
                    src={post.avatar}
                    alt={post.username}
                    className="w-10 h-10 rounded-full border-2 border-[#D4AF37]/30 object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#2C2C2C]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="font-montserrat font-semibold text-white text-sm">
                      {post.username}
                    </p>
                    {post.verified && (
                      <div className="w-4 h-4 rounded-full bg-[#00F0FF] flex items-center justify-center">
                        <HiCheck className="w-2.5 h-2.5 text-white" />
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 font-montserrat">{post.timestamp}</p>
                </div>
              </div>

              {/* Fashion Image */}
              <div className="relative aspect-square overflow-hidden bg-black">
                <motion.img
                  src={post.image}
                  alt={`Fashion post by ${post.username}`}
                  className="w-full h-full object-cover"
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={inView ? { scale: 1, opacity: 1 } : { scale: 1.1, opacity: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                />

                {/* Gradient Overlay on Hover */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                />

                {/* Quick Actions on Hover */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-4 left-4 right-4 flex gap-2"
                >
                  <button className="flex-1 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-montserrat font-semibold hover:bg-white/20 transition-colors">
                    View Post
                  </button>
                  <button className="px-4 py-2 rounded-full bg-[#FF10F0]/20 backdrop-blur-md border border-[#FF10F0]/30 text-[#FF10F0] text-sm font-montserrat font-semibold hover:bg-[#FF10F0]/30 transition-colors">
                    Save
                  </button>
                </motion.div>

                {/* Shimmer Effect */}
                <motion.div
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)',
                    transform: 'skewX(-20deg)',
                  }}
                />
              </div>

              {/* Post Content */}
              <div className="relative p-5 md:p-6">
                {/* Engagement Row */}
                <div className="flex items-center gap-4 md:gap-6 text-gray-400 mb-3">
                  <motion.button
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-2 transition-colors duration-300 ${
                      likedPosts[post.id] ? 'text-[#FF10F0]' : 'hover:text-[#FF10F0]'
                    }`}
                  >
                    <motion.div
                      animate={likedPosts[post.id] ? { scale: [1, 1.4, 1] } : {}}
                      transition={{ duration: 0.3 }}
                    >
                      <HiHeart className={`w-6 h-6 ${likedPosts[post.id] ? 'fill-current' : ''}`} />
                    </motion.div>
                    <span className="text-sm font-semibold font-montserrat">
                      {(post.likes + (likedPosts[post.id] ? 1 : 0)).toLocaleString()}
                    </span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 hover:text-[#00F0FF] transition-colors duration-300"
                  >
                    <HiChat className="w-6 h-6" />
                    <span className="text-sm font-semibold font-montserrat">{post.comments}</span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.15, rotate: 15 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 hover:text-[#D4AF37] transition-colors duration-300 ml-auto"
                  >
                    <HiShare className="w-6 h-6" />
                  </motion.button>
                </div>

                {/* Caption */}
                <p className="font-montserrat text-gray-300 text-sm md:text-base leading-relaxed">
                  <span className="font-semibold text-white">{post.username}</span>{' '}
                  {post.caption}
                </p>

                {/* View Comments Link */}
                <button className="mt-3 text-sm text-gray-500 hover:text-gray-400 font-montserrat transition-colors">
                  View all {post.comments} comments
                </button>

                {/* Bottom Accent Line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.5 }}
                  className="absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-r from-[#FF10F0] via-[#00F0FF] to-[#D4AF37] origin-left"
                />
              </div>

              {/* 3D Shadow on Hover */}
              <div
                className="absolute inset-0 pointer-events-none rounded-2xl transition-all duration-300"
                style={{
                  boxShadow: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 20px 40px -12px rgba(255, 16, 240, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'none';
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
              boxShadow: '0 0 40px rgba(212, 175, 55, 0.8)' 
            }}
            whileTap={{ scale: 0.95 }}
            className="relative group px-8 md:px-12 py-4 md:py-5 rounded-full font-montserrat text-base md:text-lg font-bold 
                     bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#0A0A0A] overflow-hidden
                     shadow-lg shadow-[#D4AF37]/50 transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              Share Your Style
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#FFD700] to-[#D4AF37]"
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
            Join 10K+ fashion enthusiasts sharing their style journey
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default Community;
