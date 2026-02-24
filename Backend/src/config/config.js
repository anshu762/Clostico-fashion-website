import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',

  hfApiKey: process.env.HF_API_KEY,
  groqApiKey: process.env.GROQ_API_KEY, 

  // New: Mongo + Clerk
  mongoUri: process.env.MONGO_URI,
  clerk: {
    secretKey: process.env.CLERK_SECRET_KEY,
    frontendApi: process.env.CLERK_PUBLISHABLE_KEY,
  },


  models: {
    chat:  'llama-3.1-8b-instant',
    tryon: 'Kwai-Kolors/Kolors-Virtual-Try-On',
    image: 'stabilityai/stable-diffusion-2-1',
  }
};
