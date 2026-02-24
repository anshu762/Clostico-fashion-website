import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import { config } from '../config/config.js';


const HF_API_URL = 'https://router.huggingface.co/models';
// Groq API - Fast and free alternative
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

// Text Generation (Chat)
export const generateChatResponse = async (userMessage) => {
  try {
    const response = await axios.post(
      GROQ_API_URL,
      {
        model: 'llama-3.1-8b-instant', // ✅ Current, fast model
        
        messages: [
          {
            role: 'system',
            content: 'You are StyleBot, a professional AI fashion stylist and advisor. You specialize in outfit recommendations, fashion trends, personal styling, color coordination, and wardrobe building. Provide helpful, friendly, and detailed fashion advice with appropriate emojis. Keep responses concise (2-3 paragraphs max) but informative and actionable.'
          },
          {
            role: 'user',
            content: userMessage
          }
        ],
        max_tokens: 300,
        temperature: 0.7,
        top_p: 0.9
      },
      {
        headers: {
          'Authorization': `Bearer ${config.groqApiKey}`,
          'Content-Type': 'application/json'
        },
        timeout: 30000 // 30 second timeout
      }
    );

    let aiResponse = response.data.choices[0].message.content;

    // Add relevant emojis if missing
    const lowerMessage = userMessage.toLowerCase();
    if (!aiResponse.includes('✨') && !aiResponse.includes('👗')) {
      if (lowerMessage.includes('gala') || lowerMessage.includes('formal') || lowerMessage.includes('wedding')) {
        aiResponse += ' ✨👗';
      } else if (lowerMessage.includes('casual') || lowerMessage.includes('everyday')) {
        aiResponse += ' 👕✨';
      } else if (lowerMessage.includes('trend') || lowerMessage.includes('fashion')) {
        aiResponse += ' 🔮💫';
      } else if (lowerMessage.includes('color')) {
        aiResponse += ' 🎨✨';
      } else if (lowerMessage.includes('sustainable') || lowerMessage.includes('eco')) {
        aiResponse += ' 🌱💚';
      }
    }

    return aiResponse;
  } catch (error) {
    console.error('Groq API Error:', error.response?.data || error.message);
    throw error;
  }
};


// Image Generation for Virtual Try-On
export const generateTryOn = async (personImagePath, garmentImagePath) => {
  try {
    const formData = new FormData();
    formData.append('person_image', fs.createReadStream(personImagePath));
    formData.append('garment_image', fs.createReadStream(garmentImagePath));

    const response = await axios.post(
      `${HF_API_URL}/${config.models.tryon}`,
      formData,
      {
        headers: {
          'Authorization': `Bearer ${config.hfApiKey}`,
          ...formData.getHeaders()
        },
        responseType: 'arraybuffer'
      }
    );

    return Buffer.from(response.data);
  } catch (error) {
    console.error('HF Try-On Error:', error.response?.data || error.message);
    throw error;
  }
};

// Fashion Image Generation
export const generateFashionImage = async (prompt) => {
  try {
    const response = await axios.post(
      `${HF_API_URL}/${config.models.image}`,
      {
        inputs: prompt,
        options: {
          wait_for_model: true
        }
      },
      {
        headers: {
          'Authorization': `Bearer ${config.hfApiKey}`,
          'Content-Type': 'application/json'
        },
        responseType: 'arraybuffer'
      }
    );

    return Buffer.from(response.data);
  } catch (error) {
    console.error('HF Image Error:', error.response?.data || error.message);
    throw error;
  }
};
