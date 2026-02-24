import { generateChatResponse } from '../utils/huggingface.js';
import { UserProfile } from '../models/UserProfile.js';

// Local fashion knowledge base
const fashionResponses = {
  gala: "For a gala event, I recommend a stunning floor-length gown in rich jewel tones like emerald or sapphire. Pair with metallic gold accessories, statement earrings, and a sleek updo. Don't forget a clutch and strappy heels! ✨👗\n\nKey styling tips:\n• Choose silk or velvet fabrics for luxury\n• Add a bold red lip for glamour\n• Keep jewelry elegant but minimal\n• Opt for strappy heels or elegant pumps",
  
  trends: "2025 fashion trends you'll love: 🔮\n\n• Metallic fabrics & holographic materials\n• Oversized blazers with cinched waists\n• Sustainable & upcycled fashion (biggest trend!)\n• Bold color blocking\n• Tech-integrated wearables\n• Neo-vintage 90s revival\n• Sheer overlays and layering\n\nWhich trend interests you most?",
  
  blazer: "Style a blazer casually:\n\n1. Pair with high-waisted jeans & white sneakers 👟\n2. Layer over a graphic tee\n3. Roll up sleeves for a relaxed vibe\n4. Add minimal gold jewelry\n5. Try with wide-leg trousers\n6. Belt it for definition\n\nColor tip: Try neutral tones! 🧥✨",
  
  capsule: "Perfect capsule wardrobe essentials:\n\n👕 Tops: 5 t-shirts, 3 button-downs, 1 blazer\n👖 Bottoms: 2 jeans, black trousers, midi skirt\n👗 Dresses: Little black dress, casual midi\n🧥 Outerwear: Trench coat, leather jacket\n👠 Shoes: White sneakers, black boots, nude heels\n\nMix & match for 50+ outfits!",

  color: "Winter color combinations:\n\n🎨 Warm: Burgundy + Grey + Gold\n🎨 Cool: Navy + Cream + Copper\n🎨 Bold: Emerald + Gold + Black\n\nPro tip: Use the 60-30-10 rule!",

  sustainable: "Sustainable fashion tips:\n\n🌱 Buy less, choose well\n🌱 Invest in quality\n🌱 Shop secondhand\n🌱 Learn basic repairs\n🌱 Support ethical brands\n🌱 Rent for special occasions\n\nEvery small step counts! 💚",

  date: "Date night outfit ideas:\n\n💕 Casual Date:\n• Fitted jeans + silk cami + leather jacket\n• Midi dress + sneakers\n• Top + skirt + denim jacket\n\n💕 Dinner Date:\n• Little black dress + heels\n• Jumpsuit + statement jewelry\n• Silk blouse + trousers + heels\n\n💕 First Date:\n• Jeans + nice top + ankle boots\n• Wrap dress + flats\n• Casual dress + cardigan\n\nBe yourself & feel confident! 💖✨",

  summer: "Summer fashion essentials:\n\n☀️ Must-Haves:\n• Linen pants/shorts\n• Flowy maxi dresses\n• Cotton t-shirts\n• Denim shorts\n• Breathable sandals\n• Wide-brim hat\n• Sunglasses\n\n🌡️ Fabrics: Cotton, linen, chambray\n🎨 Colors: White, pastels, bright colors\n\nStay cool & stylish! 🏖️✨",

  winter: "Winter fashion layering guide:\n\n❄️ Base Layer:\n• Thermal tops\n• Turtlenecks\n• Long-sleeve tees\n\n❄️ Mid Layer:\n• Sweaters\n• Cardigans\n• Fleece\n\n❄️ Outer Layer:\n• Wool coat\n• Puffer jacket\n• Trench coat\n\n🧣 Accessories:\n• Scarf, gloves, beanie\n• Warm boots\n• Tights/leggings\n\n🎨 Colors: Earth tones, burgundy, navy, black 🧥✨"
};

const getLocalResponse = (message) => {
  const lowerMessage = message.toLowerCase();
  for (const [keyword, response] of Object.entries(fashionResponses)) {
    if (lowerMessage.includes(keyword)) {
      return response;
    }
  }
  return null;
};

// NEW: Build personalized context from user profile
const buildPersonalizedPrompt = (message, userProfile) => {
  if (!userProfile || !userProfile.preferences) {
    return message;
  }

  const prefs = userProfile.preferences;
  let context = `User's Fashion Profile:\n`;
  
  if (prefs.styleVibe) {
    context += `• Style Preference: ${prefs.styleVibe}\n`;
  }
  if (prefs.budgetRange) {
    context += `• Budget Range: ${prefs.budgetRange}\n`;
  }
  if (prefs.colorsLoved && prefs.colorsLoved.length > 0) {
    context += `• Favorite Colors: ${prefs.colorsLoved.join(', ')}\n`;
  }
  if (prefs.colorsAvoid && prefs.colorsAvoid.length > 0) {
    context += `• Colors to Avoid: ${prefs.colorsAvoid.join(', ')}\n`;
  }
  if (prefs.sizes) {
    context += `• Sizes: Top ${prefs.sizes.top}, Bottom ${prefs.sizes.bottom}, Shoe ${prefs.sizes.shoe}\n`;
  }

  const personalizedPrompt = `${context}\nUser Question: ${message}\n\nProvide personalized fashion advice considering the user's style preferences, budget, and favorite colors. Be specific and practical.`;
  
  return personalizedPrompt;
};

export const chat = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || message.trim() === '') {
      return res.status(400).json({
        error: 'Message is required'
      });
    }

    console.log('Chat request received:', { message, hasAuth: !!req.auth });

    // Try to get user profile if authenticated
    let userProfile = null;
    if (req.auth && req.auth.userId) {
      try {
        userProfile = await UserProfile.findOne({ clerkUserId: req.auth.userId });
        console.log('User profile loaded:', !!userProfile);
      } catch (err) {
        console.log('Could not fetch user profile:', err.message);
      }
    }

    // Try local response first (faster)
    const localResponse = getLocalResponse(message);
    if (localResponse) {
      // Add personalization note if user has profile
      let finalResponse = localResponse;
      if (userProfile && userProfile.preferences) {
        const prefs = userProfile.preferences;
        if (prefs.styleVibe || prefs.colorsLoved) {
          finalResponse += `\n\n✨ *Personalized for your ${prefs.styleVibe || 'unique'} style*`;
          if (prefs.colorsLoved && prefs.colorsLoved.length > 0) {
            finalResponse += `\nSince you love ${prefs.colorsLoved.join(', ')}, try incorporating these colors!`;
          }
        }
      }

      return res.json({
        response: finalResponse,
        source: 'local',
        personalized: !!userProfile
      });
    }

    // Use AI for complex queries with personalization
    try {
      const personalizedMessage = buildPersonalizedPrompt(message, userProfile);
      const aiResponse = await generateChatResponse(personalizedMessage);
      
      return res.json({
        response: aiResponse,
        source: 'ai',
        personalized: !!userProfile
      });
    } catch (aiError) {
      // Fallback response with personalization
      let fallbackMsg = `I'd love to help you with "${message}"! Fashion is all about self-expression. ✨\n\nCould you share more details?\n• What's the occasion?\n• Your style preference?\n• Any specific pieces in mind?\n\nThis helps me give you personalized advice! 💫`;

      if (userProfile && userProfile.preferences) {
        fallbackMsg += `\n\nBy the way, I see you prefer ${userProfile.preferences.styleVibe || 'stylish'} looks!`;
      }

      return res.json({
        response: fallbackMsg,
        source: 'fallback',
        personalized: !!userProfile
      });
    }

  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({
      error: 'Failed to generate response',
      message: error.message
    });
  }
};
