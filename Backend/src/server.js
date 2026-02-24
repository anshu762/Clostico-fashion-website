import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';

import { config } from './config/config.js';
import chatRoutes from './routes/chatRoutes.js';
import tryonRoutes from './routes/tryonRoutes.js';
import communityRoutes from './routes/communityRoutes.js';
import profileRoutes from './routes/profileRoutes.js'; // NEW
import wardrobeRoutes from './routes/wardrobeRoutes.js';

const app = express();

app.use(cors({
  origin: config.frontendUrl,
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// MongoDB connection
mongoose.connect(config.mongoUri, {
  dbName: 'clostico',
})
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err.message));

// Existing routes…
app.use('/api/chat', chatRoutes);
app.use('/api/tryon', tryonRoutes);
app.use('/api/community', communityRoutes);

// NEW: profile routes
app.use('/api/profile', profileRoutes);

app.use('/api/wardrobe', wardrobeRoutes); // ✅ NEW

app.get('/', (req, res) => {
  res.json({ message: 'Clostico API running' });
});

// app.listen(config.port, () => {
//   console.log(`🚀 Clostico Backend running on http://localhost:${config.port}`);
//   console.log(`📱 Frontend URL: ${config.frontendUrl}`)
// });
const PORT = process.env.PORT || config.port;
app.listen(PORT, () => {
  console.log(`🚀 Clostico Backend running on port ${PORT}`);
});   









// import express from 'express';
// import cors from 'cors';
// import cookieParser from 'cookie-parser';
// import mongoose from 'mongoose';
// import { config } from './config/config.js';
// import chatRoutes from './routes/chatRoutes.js';
// import tryonRoutes from './routes/tryonRoutes.js';
// import communityRoutes from './routes/communityRoutes.js';
// import profileRoutes from './routes/profileRoutes.js';
// import path from 'path';
// import { fileURLToPath } from 'url';
// import fs from 'fs';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const app = express();

// // Middleware
// app.use(cors({
//   origin: config.frontendUrl,
//   credentials: true
// }));
// app.use(cookieParser());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Serve uploaded files
// app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// // Create upload directories if they don't exist
// const uploadDirs = ['uploads/community', 'uploads/tryon'];
// uploadDirs.forEach(dir => {
//   const fullPath = path.join(__dirname, '..', dir);
//   if (!fs.existsSync(fullPath)) {
//     fs.mkdirSync(fullPath, { recursive: true });
//   }
// });

// // MongoDB connection
// mongoose.connect(config.mongoUri, {
//   dbName: 'clostico',
// })
//   .then(() => console.log('✅ MongoDB connected'))
//   .catch((err) => console.error('MongoDB connection error:', err.message));


// // Routes
// app.use('/api/chat', chatRoutes);
// app.use('/api/tryon', tryonRoutes);
// app.use('/api/community', communityRoutes);

// // Health check
// app.get('/api/health', (req, res) => {
//   res.json({ 
//     status: 'ok', 
//     message: 'Clostico Backend API is running!',
//     timestamp: new Date().toISOString()
//   });
// });

// // Error handling
// app.use((err, req, res, next) => {
//   console.error('Error:', err);
//   res.status(500).json({ 
//     error: 'Internal server error',
//     message: err.message 
//   });
// });

// // Start server
// app.listen(config.port, () => {
//   console.log(`\n🚀 Clostico Backend running on http://localhost:${config.port}`);
//   console.log(`📱 Frontend URL: ${config.frontendUrl}`);
//   console.log(`🤖 AI Models configured and ready!`);
//   console.log(`\n📚 API Endpoints:`);
//   console.log(`   POST /api/chat - AI Fashion Chatbot`);
//   console.log(`   POST /api/tryon - Virtual Try-On`);
//   console.log(`   GET  /api/community - Get all posts`);
//   console.log(`   POST /api/community - Create post`);
//   console.log(`   POST /api/community/:id/like - Like post`);
//   console.log(`\n✅ Backend ready to accept requests!\n`);
// });
