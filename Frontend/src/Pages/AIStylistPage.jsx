import React, { useState, useEffect } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { FiSend, FiUser, FiMessageCircle } from 'react-icons/fi';
import { AiOutlineRobot } from 'react-icons/ai';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const AIStylistPage = () => {
  const { getToken, isSignedIn } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);

  // Fetch user profile on mount
  useEffect(() => {
    if (isSignedIn) {
      fetchUserProfile();
    } else {
      setProfileLoading(false);
    }
  }, [isSignedIn]);

  const fetchUserProfile = async () => {
    try {
      const token = await getToken(); 
      const res = await fetch(`${API_BASE}/api/profile/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        const data = await res.json();
        setUserProfile(data);
      }
    } catch (err) {
      console.error('Failed to fetch profile:', err);
    } finally {
      setProfileLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
     const token = isSignedIn ? await getToken() : null;
      
      const res = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();

      if (res.ok) {
        const aiMessage = {
          role: 'assistant',
          content: data.response,
          source: data.source,
        };
        setMessages((prev) => [...prev, aiMessage]);
      } else {
        throw new Error(data.error || 'Failed to get response');
      }
    } catch (err) {
      const errorMessage = {
        role: 'assistant',
        content: `Sorry, I couldn't process your request: ${err.message}`,
        source: 'error',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Quick prompt suggestions
  const quickPrompts = [
    "What should I wear to a formal event?",
    "Suggest casual outfits for summer",
    "Help me style a blazer",
    "What colors go well together?",
  ];

  const useQuickPrompt = (prompt) => {
    setInput(prompt);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#1A0520] to-[#0A0A0A] text-white pt-20">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] mb-4">
            <AiOutlineRobot className="text-3xl" />
          </div>
          <h1 className="text-4xl font-playfair font-bold bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] bg-clip-text text-transparent mb-2">
            Your AI Fashion Stylist
          </h1>
          <p className="text-gray-400 font-montserrat">
            {isSignedIn && userProfile
              ? `Personalized recommendations based on your style preferences`
              : 'Get fashion advice tailored to you'}
          </p>

          {/* User Profile Summary */}
          {isSignedIn && userProfile && (
            <div className="mt-4 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
              <p className="text-sm text-gray-300 font-montserrat">
                <span className="text-[#FF10F0]">Style:</span> {userProfile.preferences?.styleVibe || 'Not set'} |{' '}
                <span className="text-[#00D4FF]">Budget:</span> {userProfile.preferences?.budgetRange || 'Not set'} |{' '}
                <span className="text-[#FF10F0]">Loves:</span> {userProfile.preferences?.colorsLoved?.join(', ') || 'Not set'}
              </p>
            </div>
          )}
        </div>

        {/* Chat Container */}
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
          {/* Messages */}
          <div className="h-[500px] overflow-y-auto p-6 space-y-4 scrollbar-thin scrollbar-thumb-[#FF10F0] scrollbar-track-transparent">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <AiOutlineRobot className="text-6xl text-gray-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-400 mb-2">
                  Start a conversation!
                </h3>
                <p className="text-gray-500 mb-6">
                  Ask me anything about fashion, styling, or trends.
                </p>

                {/* Quick Prompts */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl">
                  {quickPrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => useQuickPrompt(prompt)}
                      className="px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm text-left transition-all duration-300"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-3 ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] flex items-center justify-center flex-shrink-0">
                      <AiOutlineRobot className="text-sm" />
                    </div>
                  )}

                  <div
                    className={`max-w-[75%] px-4 py-3 rounded-2xl ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] text-white'
                        : 'bg-white/10 text-gray-200'
                    }`}
                  >
                    <p className="whitespace-pre-wrap font-montserrat text-sm leading-relaxed">
                      {msg.content}
                    </p>
                    {msg.source && (
                      <p className="text-xs text-gray-400 mt-2">
                        Source: {msg.source}
                      </p>
                    )}
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                      <FiUser className="text-sm" />
                    </div>
                  )}
                </div>
              ))
            )}

            {loading && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] flex items-center justify-center">
                  <AiOutlineRobot className="text-sm animate-pulse" />
                </div>
                <div className="bg-white/10 px-4 py-3 rounded-2xl">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="border-t border-white/10 p-4 bg-white/5">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about fashion..."
                className="flex-1 px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0] font-montserrat"
                disabled={loading}
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="px-6 py-3 bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] rounded-xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FiSend className="text-xl" />
              </button>
            </div>
          </div>
        </div>

        {/* Info Note */}
        {!isSignedIn && (
          <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl text-center">
            <p className="text-yellow-300 text-sm font-montserrat">
              💡 <strong>Sign in</strong> to get personalized recommendations based on your style profile!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIStylistPage;
