import React from 'react';
import { FaInstagram, FaTwitter, FaYoutube, FaHeart } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '#' },
      { name: 'Press Kit', href: '#' },
      { name: 'Contact', href: '#' },
    ],
    features: [
      { name: 'AI Try-On', href: '/try-on' },
      { name: 'Personal Stylist', href: '/stylist' },
      { name: 'Digital Wardrobe', href: '/wardrobe' },
      { name: 'Community', href: '/community' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'GDPR', href: '#' },
    ],
  };

  const socialLinks = [
    {
      icon: <FaInstagram size={20} />,
      href: 'https://instagram.com',
      color: 'hover:text-[#FF10F0]',
      label: 'Instagram'
    },
    {
      icon: <FaTwitter size={20} />,
      href: 'https://twitter.com',
      color: 'hover:text-[#00F0FF]',
      label: 'Twitter'
    },
    {
      icon: <FaYoutube size={20} />,
      href: 'https://youtube.com',
      color: 'hover:text-red-500',
      label: 'YouTube'
    },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-[#0A0A0A] via-[#1A0520] to-[#000000] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <span className="text-2xl">✨</span>
              <span className="text-2xl font-playfair font-bold bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] bg-clip-text text-transparent">
                CLOSTICO
              </span>
            </Link>
            <p className="text-gray-400 text-sm font-montserrat">
              The future of fashion, powered by AI. Experience luxury, innovation, and style like never before.
            </p>
            {/* Social Links */}
            <div className="flex gap-4 pt-2">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 bg-white/5 rounded-lg ${social.color} transition-all duration-300 hover:bg-white/10`}
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 font-playfair">COMPANY</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-[#FF10F0] transition-colors duration-300 text-sm font-montserrat"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Features Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 font-playfair">FEATURES</h3>
            <ul className="space-y-2">
              {footerLinks.features.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-[#00D4FF] transition-colors duration-300 text-sm font-montserrat"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 font-playfair">LEGAL</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-300 text-sm font-montserrat"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm font-montserrat text-center md:text-left">
            © {currentYear} Clostico. All rights reserved. Designed for the future with <FaHeart className="inline text-[#FF10F0]" />
          </p>

          {/* Scroll to Top Button */}
          <button
            onClick={scrollToTop}
            className="px-4 py-2 bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] rounded-lg font-semibold hover:opacity-90 transition-opacity text-sm"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;











// import React from 'react';
// import { motion } from 'framer-motion';
// import { FaInstagram, FaTwitter, FaTiktok, FaYoutube, FaHeart } from 'react-icons/fa';
// import { HiMail, HiSparkles, HiArrowUp } from 'react-icons/hi';
// import { Link } from 'react-router-dom';

// const Footer = () => {
//   const currentYear = new Date().getFullYear();

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const footerLinks = {
//     company: [
//       { name: 'About Us', href: '#about' },
//       { name: 'Careers', href: '#' },
//       { name: 'Press Kit', href: '#' },
//       { name: 'Contact', href: '#' },
//     ],
//     features: [
//       { name: 'AI Try-On', href: '#tryon' },
//       { name: 'Personal Stylist', href: '#stylist' },
//       { name: 'Digital Wardrobe', href: '#wardrobe' },
//       { name: 'Community', href: '#community' },
//     ],
//     legal: [
//       { name: 'Privacy Policy', href: '#' },
//       { name: 'Terms of Service', href: '#' },
//       { name: 'Cookie Policy', href: '#' },
//       { name: 'GDPR', href: '#' },
//     ],
//   };

//   const socialLinks = [
//     { 
//       icon: <FaInstagram />, 
//       href: 'https://instagram.com', 
//       color: 'hover:text-[#FF10F0]',
//       label: 'Instagram'
//     },
//     { 
//       icon: <FaTwitter />, 
//       href: 'https://twitter.com', 
//       color: 'hover:text-[#00F0FF]',
//       label: 'Twitter'
//     },
//     { 
//       icon: <FaYoutube />, 
//       href: 'https://youtube.com', 
//       color: 'hover:text-[#800020]',
//       label: 'YouTube'
//     },
//   ];

//   const handleLinkClick = (href) => {
//     if (href.startsWith('#')) {
//       const element = document.querySelector(href);
//       if (element) {
//         element.scrollIntoView({ behavior: 'smooth' });
//       }
//     }
//   };

//   return (
//     <footer className="relative bg-[#0A0A0A] border-t border-[#D4AF37]/20 overflow-hidden">
//       {/* Animated Background Glow */}
//       <div className="absolute inset-0 opacity-30 pointer-events-none">
//         <motion.div
//           animate={{
//             scale: [1, 1.2, 1],
//             opacity: [0.3, 0.5, 0.3],
//           }}
//           transition={{
//             duration: 8,
//             repeat: Infinity,
//             ease: 'easeInOut',
//           }}
//           className="absolute top-0 left-1/4 w-96 h-96 bg-[#FF10F0] rounded-full blur-[120px]"
//         />
//         <motion.div
//           animate={{
//             scale: [1.2, 1, 1.2],
//             opacity: [0.5, 0.3, 0.5],
//           }}
//           transition={{
//             duration: 8,
//             repeat: Infinity,
//             ease: 'easeInOut',
//           }}
//           className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00F0FF] rounded-full blur-[120px]"
//         />
//       </div>

//       {/* Main Footer Content */}
//       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
//         {/* Top Section - Grid Layout */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          
//           {/* Brand Column */}
//           <div className="col-span-1 md:col-span-2 lg:col-span-1">
//             <Link to="/" className="inline-flex items-center space-x-2 mb-4 group">
//               <HiSparkles className="text-3xl text-[#D4AF37] group-hover:text-[#FF10F0] transition-colors duration-300" />
//               <h3 className="font-playfair text-3xl font-bold bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] 
//                            bg-clip-text text-transparent">
//                 CLOSTICO
//               </h3>
//             </Link>
//             <p className="text-gray-400 font-montserrat text-sm leading-relaxed mb-6 max-w-xs">
//               The future of fashion, powered by AI. Experience luxury, innovation, and style like never before.
//             </p>
//             {/* Social Icons */}
//             <div className="flex space-x-4">
//               {socialLinks.map((social, index) => (
//                 <motion.a
//                   key={index}
//                   href={social.href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   aria-label={social.label}
//                   whileHover={{ scale: 1.2, y: -5 }}
//                   whileTap={{ scale: 0.9 }}
//                   className={`text-2xl text-gray-500 ${social.color} transition-colors duration-300`}
//                 >
//                   {social.icon}
//                 </motion.a>
//               ))}
//             </div>
//           </div>

//           {/* Company Links */}
//           <div>
//             <h4 className="font-montserrat text-[#D4AF37] font-semibold text-sm uppercase tracking-wider mb-4">
//               Company
//             </h4>
//             <ul className="space-y-3">
//               {footerLinks.company.map((link, index) => (
//                 <li key={index}>
//                   {link.href.startsWith('#') ? (
//                     <button
//                       onClick={() => handleLinkClick(link.href)}
//                       className="text-gray-400 hover:text-[#FF10F0] font-montserrat text-sm transition-colors duration-300 
//                                hover:translate-x-1 inline-block"
//                     >
//                       {link.name}
//                     </button>
//                   ) : (
//                     <Link
//                       to={link.href}
//                       className="text-gray-400 hover:text-[#FF10F0] font-montserrat text-sm transition-colors duration-300 
//                                hover:translate-x-1 inline-block"
//                     >
//                       {link.name}
//                     </Link>
//                   )}
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Features Links */}
//           <div>
//             <h4 className="font-montserrat text-[#D4AF37] font-semibold text-sm uppercase tracking-wider mb-4">
//               Features
//             </h4>
//             <ul className="space-y-3">
//               {footerLinks.features.map((link, index) => (
//                 <li key={index}>
//                   <button
//                     onClick={() => handleLinkClick(link.href)}
//                     className="text-gray-400 hover:text-[#00F0FF] font-montserrat text-sm transition-colors duration-300 
//                              hover:translate-x-1 inline-block"
//                   >
//                     {link.name}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Newsletter Column */}
//           <div>
//             <h4 className="font-montserrat text-[#D4AF37] font-semibold text-sm uppercase tracking-wider mb-4">
//               Exclusive Access
//             </h4>
//             <p className="text-gray-400 font-montserrat text-sm mb-4">
//               Subscribe for early access to new features and style insights.
//             </p>
//             <div className="flex flex-col space-y-3">
//               <div className="relative">
//                 <input
//                   type="email"
//                   placeholder="Your email"
//                   className="w-full bg-[#2C2C2C] border border-[#D4AF37]/30 rounded-full px-4 py-2.5 pr-12
//                            font-montserrat text-sm text-white placeholder-gray-500
//                            focus:outline-none focus:border-[#FF10F0] focus:ring-2 focus:ring-[#FF10F0]/20
//                            transition-all duration-300"
//                 />
//                 <motion.button
//                   whileHover={{ scale: 1.1 }}
//                   whileTap={{ scale: 0.9 }}
//                   className="absolute right-1 top-1/2 -translate-y-1/2 bg-gradient-to-r from-[#FF10F0] to-[#00F0FF] 
//                            p-2 rounded-full text-white shadow-lg shadow-[#FF10F0]/30"
//                   aria-label="Subscribe"
//                 >
//                   <HiMail className="text-lg" />
//                 </motion.button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Divider */}
//         <div className="h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent mb-8"></div>

//         {/* Bottom Section */}
//         <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
//           {/* Copyright */}
//           <p className="text-gray-500 font-montserrat text-sm text-center md:text-left">
//             © {currentYear} Clostico. All rights reserved. Designed for the future with{' '}
//             <FaHeart className="inline text-[#FF10F0] text-xs mx-1" />
//           </p>

//           {/* Legal Links */}
//           <div className="flex flex-wrap justify-center md:justify-end items-center gap-4">
//             {footerLinks.legal.map((link, index) => (
//               <Link
//                 key={index}
//                 to={link.href}
//                 className="text-gray-500 hover:text-[#D4AF37] font-montserrat text-xs transition-colors duration-300"
//               >
//                 {link.name}
//               </Link>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Scroll to Top Button */}
//       <motion.button
//         onClick={scrollToTop}
//         whileHover={{ scale: 1.1, boxShadow: '0 0 30px rgba(212, 175, 55, 0.6)' }}
//         whileTap={{ scale: 0.9 }}
//         className="fixed bottom-8 right-8 z-40 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] 
//                  p-3 rounded-full shadow-lg shadow-[#D4AF37]/50 text-[#0A0A0A]
//                  hover:shadow-[#D4AF37]/80 transition-shadow duration-300"
//         aria-label="Scroll to top"
//       >
//         <HiArrowUp className="text-2xl" />
//       </motion.button>
//     </footer>
//   );
// };

// export default Footer;
