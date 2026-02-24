import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiChat, HiCheck, HiSparkles, HiX, HiPaperAirplane, HiRefresh } from 'react-icons/hi';

const Stylist = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [chatOpen, setChatOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    { 
      type: 'bot', 
      text: "Hi! I'm StyleBot, your personal AI fashion assistant. I can help you with outfit recommendations, style advice, trend insights, and wardrobe tips. What would you like to know? 👗✨",
      timestamp: new Date()
    }
  ]);
  const [error, setError] = useState('');
  
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  // Backend API URL
  const BACKEND_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

  const features = [
    { 
      text: 'Personalized outfit recommendations',
      icon: '👗',
      delay: 0.2 
    },
    { 
      text: 'Trend forecasting & insights',
      icon: '📈',
      delay: 0.3 
    },
    { 
      text: 'Style advice tailored to you',
      icon: '💎',
      delay: 0.4 
    },
    { 
      text: 'Wardrobe optimization tips',
      icon: '✨',
      delay: 0.5 
    },
  ];

  const suggestedQuestions = [
    "What should I wear to a gala?",
    "Latest fashion trends for 2025?",
    "How to style a blazer casually?",
    "Build a capsule wardrobe",
    "Color combinations for winter",
    "Sustainable fashion tips"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Call Backend API
  const callBackendAPI = async (userMessage) => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMessage }),
      });

      if (!response.ok) {
        throw new Error(`Backend error: ${response.status}`);
      }

      const data = await response.json();
      
      return {
        text: data.response,
        source: data.source
      };
    } catch (error) {
      console.error('Backend API Error:', error);
      throw error;
    }
  };

  // Main response generator
  const generateAIResponse = async (userMessage) => {
    try {
      const result = await callBackendAPI(userMessage);
      return result.text;
    } catch (error) {
      console.error('Error generating response:', error);
      // Fallback response if backend fails
      return `I'd love to help you with "${userMessage}"! Fashion is all about self-expression. ✨\n\nCould you share more details?\n• What's the occasion or setting?\n• Your style preference (casual, formal, edgy, classic)?\n• Any specific pieces or colors in mind?\n\nThis helps me give you personalized advice! 💫👗`;
    }
  };

  const handleSendMessage = async (e, quickQuestion = null) => {
    e?.preventDefault();
    
    const messageText = quickQuestion || inputValue.trim();
    
    if (!messageText) return;

    const userMessage = {
      type: 'user',
      text: messageText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);
    setError('');

    try {
      // Simulate natural typing delay
      await new Promise(resolve => setTimeout(resolve, 600));

      const botResponse = await generateAIResponse(messageText);

      const botMessage = {
        type: 'bot',
        text: botResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (err) {
      console.error('Error generating response:', err);
      setError('Having a quick fashion moment! Try again 💫');
      
      const errorMessage = {
        type: 'bot',
        text: "Oops! I had a brief styling delay. Could you rephrase your question? I want to give you the best fashion advice! 💕",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickQuestion = (question) => {
    handleSendMessage(null, question);
  };

  const resetChat = () => {
    setMessages([
      { 
        type: 'bot', 
        text: "Hi! I'm StyleBot, your personal AI fashion assistant. I can help you with outfit recommendations, style advice, trend insights, and wardrobe tips. What would you like to know? 👗✨",
        timestamp: new Date()
      }
    ]);
    setError('');
  };

  return (
    <section 
      id="stylist"
      className="relative py-20 md:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#0A0A0A] via-[#2C2C2C] to-[#0A0A0A] overflow-hidden"
      ref={ref}
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#FF10F0] rounded-full blur-[120px] opacity-20" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#00F0FF] rounded-full blur-[120px] opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={inView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
              transition={{ duration: 0.6, type: 'spring' }}
              className="mb-6"
            >
              <HiSparkles className="text-5xl text-[#D4AF37]" />
            </motion.div>

            <h2 className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] bg-clip-text text-transparent">
              Your Digital Stylist
            </h2>
            
            <p className="font-montserrat text-lg sm:text-xl md:text-2xl text-gray-400 mb-8 md:mb-10">
              Meet your digital stylist — available{' '}
              <span className="text-[#FF10F0] font-semibold">24/7</span>
            </p>

            <div className="space-y-4 mb-10 md:mb-12">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.5, delay: feature.delay }}
                  className="flex items-start gap-4 group"
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className="mt-1 flex-shrink-0"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FF10F0] to-[#00F0FF] flex items-center justify-center">
                      <HiCheck className="w-5 h-5 text-white" strokeWidth={3} />
                    </div>
                  </motion.div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{feature.icon}</span>
                    <p className="font-montserrat text-base md:text-lg text-gray-300 group-hover:text-white transition-colors duration-300">
                      {feature.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ 
                scale: 1.05, 
                boxShadow: '0 0 40px rgba(255, 16, 240, 1)' 
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setChatOpen(true)}
              className="px-8 md:px-12 py-4 md:py-5 rounded-full font-montserrat text-base md:text-lg font-bold 
                       bg-gradient-to-r from-[#FF10F0] to-[#00F0FF] text-white overflow-hidden
                       shadow-lg shadow-[#FF10F0]/50 transition-all duration-300 relative group"
            >
              <span className="relative z-10 flex items-center gap-2">
                <HiChat className="text-xl" />
                Chat with StyleBot
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#00F0FF] to-[#FF10F0]"
                initial={{ x: '100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.4 }}
              />
            </motion.button>
          </motion.div>

          {/* Right Column - Chat Preview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-[#2C2C2C]/80 backdrop-blur-lg rounded-2xl p-6 md:p-8 border-2 border-[#FF10F0]/50 shadow-[0_0_30px_rgba(255,16,240,0.3)] relative overflow-hidden"
            >
              <motion.div
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 bg-gradient-to-br from-[#FF10F0]/20 to-[#00F0FF]/20 pointer-events-none"
              />

              <div className="relative flex items-center gap-4 mb-6 pb-4 border-b border-[#D4AF37]/30">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="w-14 h-14 rounded-full bg-gradient-to-br from-[#FF10F0] to-[#00F0FF] flex items-center justify-center shadow-lg"
                >
                  <HiChat className="w-7 h-7 text-white" />
                </motion.div>
                <div>
                  <h3 className="font-playfair text-xl md:text-2xl font-bold text-white">StyleBot</h3>
                  <p className="text-sm text-gray-400 flex items-center gap-2">
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-2 h-2 rounded-full bg-[#00F0FF]"
                    />
                    AI-Powered Fashion Expert
                  </p>
                </div>
              </div>

              <div className="relative space-y-4 mb-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-end"
                >
                  <div className="max-w-[85%] p-4 rounded-2xl bg-[#FF10F0]/20 border border-[#FF10F0]/40 backdrop-blur-sm">
                    <p className="font-montserrat text-sm text-white">
                      What should I wear to a gala tonight?
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex justify-start"
                >
                  <div className="max-w-[85%] p-4 rounded-2xl bg-[#0A0A0A]/80 border border-[#D4AF37]/30 backdrop-blur-sm">
                    <p className="font-montserrat text-sm text-white leading-relaxed">
                      For a gala, I recommend a stunning floor-length gown in rich jewel tones. Pair with metallic gold accessories and statement earrings! ✨
                    </p>
                  </div>
                </motion.div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setChatOpen(true)}
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#FF10F0] to-[#00F0FF] text-white font-montserrat font-semibold text-sm"
              >
                Start Your Style Conversation →
              </motion.button>
            </motion.div>

            <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-[#D4AF37]/30 pointer-events-none rounded-tr-3xl" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-[#D4AF37]/30 pointer-events-none rounded-bl-3xl" />
          </motion.div>
        </div>
      </div>

      {/* Floating Chat Button */}
      <AnimatePresence>
        {!chatOpen && (
          <motion.button
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setChatOpen(true)}
            className="fixed bottom-8 right-8 w-16 h-16 md:w-20 md:h-20 rounded-full 
                     bg-gradient-to-br from-[#FF10F0] to-[#00F0FF] 
                     flex items-center justify-center shadow-2xl z-50
                     transition-all duration-300"
            style={{
              boxShadow: '0 0 40px rgba(255, 16, 240, 0.6), 0 0 80px rgba(0, 240, 255, 0.4)',
            }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <HiChat className="w-7 h-7 md:w-9 md:h-9 text-white" />
            </motion.div>
            
            <motion.div
              animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full bg-[#FF10F0]"
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Full-Screen Chat Modal */}
            {/* Full-Screen Chat Modal */}
      <AnimatePresence>
        {chatOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setChatOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                       md:top-auto md:left-auto md:translate-x-0 md:translate-y-0
                       md:bottom-4 md:right-4
                       w-[95vw] md:w-[500px] 
                       h-[90vh] md:h-[750px] max-h-[90vh]
                       bg-[#2C2C2C] rounded-3xl shadow-2xl z-50 overflow-hidden
                       border-2 border-[#FF10F0]/50 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 md:p-5 bg-gradient-to-r from-[#FF10F0] to-[#00F0FF] flex-shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <HiChat className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-base md:text-lg font-bold text-white flex items-center gap-2">
                      StyleBot
                      <span className="text-[10px] md:text-xs bg-white/20 px-2 py-0.5 rounded-full">AI</span>
                    </h3>
                    <p className="text-[10px] md:text-xs text-white/80 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                      Online & Ready to Help
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={resetChat}
                    className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
                    title="Reset chat"
                  >
                    <HiRefresh className="w-4 h-4 text-white" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setChatOpen(false)}
                    className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
                  >
                    <HiX className="w-5 h-5 text-white" />
                  </motion.button>
                </div>
              </div>

              {/* Quick Questions */}
              {messages.length === 1 && (
                <div className="px-4 py-3 bg-[#0A0A0A]/50 border-b border-[#D4AF37]/20 flex-shrink-0">
                  <p className="text-xs text-gray-400 mb-2 font-montserrat">Quick questions:</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestedQuestions.slice(0, 3).map((question, idx) => (
                      <motion.button
                        key={idx}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleQuickQuestion(question)}
                        className="text-xs px-3 py-1.5 rounded-full bg-[#FF10F0]/20 border border-[#FF10F0]/30 text-white hover:bg-[#FF10F0]/30 transition-colors font-montserrat"
                      >
                        {question}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {/* Messages Container */}
              <div 
                ref={chatContainerRef}
                className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#0A0A0A]/30"
                style={{ scrollBehavior: 'smooth' }}
              >
                {messages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] ${msg.type === 'user' ? 'order-2' : 'order-1'}`}>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className={`p-3 md:p-4 rounded-2xl ${
                          msg.type === 'user'
                            ? 'bg-gradient-to-r from-[#FF10F0] to-[#00F0FF] text-white'
                            : 'bg-[#2C2C2C] border border-[#D4AF37]/30 text-white'
                        }`}
                      >
                        <p className="font-montserrat text-xs md:text-sm leading-relaxed whitespace-pre-line">
                          {msg.text}
                        </p>
                      </motion.div>
                      <p className="text-[10px] md:text-xs text-gray-500 mt-1 px-2 font-montserrat">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </motion.div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="bg-[#2C2C2C] border border-[#D4AF37]/30 p-4 rounded-2xl">
                      <div className="flex gap-2">
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            animate={{ y: [0, -8, 0] }}
                            transition={{
                              duration: 0.6,
                              repeat: Infinity,
                              delay: i * 0.2,
                            }}
                            className="w-2 h-2 rounded-full bg-[#D4AF37]"
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Error Message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-center"
                  >
                    <div className="bg-red-500/20 border border-red-500/50 px-4 py-2 rounded-full">
                      <p className="text-xs text-red-300 font-montserrat">{error}</p>
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Additional Quick Questions */}
              {messages.length > 1 && (
                <div className="px-4 py-2 bg-[#0A0A0A]/50 border-t border-[#D4AF37]/20 flex-shrink-0">
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {suggestedQuestions.slice(3, 6).map((question, idx) => (
                      <motion.button
                        key={idx}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleQuickQuestion(question)}
                        className="text-xs px-3 py-1.5 rounded-full bg-[#00F0FF]/20 border border-[#00F0FF]/30 text-white hover:bg-[#00F0FF]/30 transition-colors font-montserrat whitespace-nowrap flex-shrink-0"
                      >
                        {question}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Field */}
              <div className="p-3 md:p-4 bg-[#0A0A0A]/50 border-t-2 border-[#D4AF37]/20 flex-shrink-0">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask me about fashion..."
                    className="flex-1 bg-[#2C2C2C] border border-[#D4AF37]/30 rounded-full px-4 md:px-5 py-2.5 md:py-3 
                             text-xs md:text-sm text-white placeholder:text-gray-500 
                             focus:outline-none focus:border-[#FF10F0] focus:ring-2 focus:ring-[#FF10F0]/20
                             transition-all duration-300 font-montserrat"
                    disabled={isTyping}
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={isTyping || !inputValue.trim()}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-[#FF10F0] to-[#00F0FF] 
                             flex items-center justify-center transition-all duration-300 shadow-lg shadow-[#FF10F0]/50
                             disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <HiPaperAirplane className="w-4 h-4 md:w-5 md:h-5 text-white" />
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Stylist;
