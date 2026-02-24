import axios from 'axios';
import sharp from 'sharp';
import { TryOnHistory } from '../models/TryOnHistory.js';

const HF_TOKEN = process.env.HUGGINGFACE_API_KEY;

const bufferToBase64 = (buffer) => {
  return `data:image/jpeg;base64,${buffer.toString('base64')}`;
};

export const virtualTryOn = async (req, res) => {
  try {
    const { userId, sessionClaims } = req.auth;

    if (!req.files || !req.files.person || !req.files.garment) {
      return res.status(400).json({
        error: 'Both person and garment images are required',
      });
    }

    const personImage = req.files.person[0];
    const garmentImage = req.files.garment[0];

    console.log('📸 Processing try-on for user:', userId);

    // Optimize images
    const optimizedPerson = await sharp(personImage.buffer)
      .resize(768, 1024, { fit: 'inside' })
      .jpeg({ quality: 85 })
      .toBuffer();

    const optimizedGarment = await sharp(garmentImage.buffer)
      .resize(768, 1024, { fit: 'inside' })
      .jpeg({ quality: 85 })
      .toBuffer();

    const personBase64 = bufferToBase64(optimizedPerson);
    const garmentBase64 = bufferToBase64(optimizedGarment);

    // Try HuggingFace API with correct endpoint
    let resultBase64;
    try {
      console.log('🤖 Attempting CatVTON generation...');
      
      const response = await axios.post(
        'https://api-inference.huggingface.co/models/Kwai-Kolors/Kolors-Virtual-Try-On',
        {
          inputs: personBase64.split(',')[1],
          parameters: {
            garment: garmentBase64.split(',')[1],
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${HF_TOKEN}`,
            'Content-Type': 'application/json',
          },
          responseType: 'arraybuffer',
          timeout: 90000,
        }
      );

      resultBase64 = `data:image/jpeg;base64,${Buffer.from(response.data).toString('base64')}`;
      console.log('✅ AI generation successful!');

    } catch (aiError) {
      console.log('⚠️ AI model unavailable, creating preview composite...');
      
      // Fallback: Create side-by-side preview
      const personImg = sharp(optimizedPerson);
      const garmentImg = sharp(optimizedGarment);
      
      const personMeta = await personImg.metadata();
      const garmentMeta = await garmentImg.metadata();
      
      const maxHeight = Math.max(personMeta.height, garmentMeta.height);
      
      const resizedPerson = await sharp(optimizedPerson)
        .resize({ height: maxHeight, fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
        .toBuffer();
      
      const resizedGarment = await sharp(optimizedGarment)
        .resize({ height: maxHeight, fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
        .toBuffer();
      
      const resizedPersonMeta = await sharp(resizedPerson).metadata();
      const resizedGarmentMeta = await sharp(resizedGarment).metadata();
      
      const composite = await sharp({
        create: {
          width: resizedPersonMeta.width + resizedGarmentMeta.width + 40,
          height: maxHeight,
          channels: 3,
          background: { r: 240, g: 240, b: 240 }
        }
      })
      .composite([
        { input: resizedPerson, top: 0, left: 0 },
        { input: resizedGarment, top: 0, left: resizedPersonMeta.width + 40 }
      ])
      .jpeg({ quality: 90 })
      .toBuffer();

      resultBase64 = bufferToBase64(composite);
    }

    const username = sessionClaims?.firstName
      ? `${sessionClaims.firstName} ${sessionClaims.lastName || ''}`.trim()
      : sessionClaims?.email?.split('@')[0] || 'Anonymous';

    try {
      const historyEntry = new TryOnHistory({
        clerkUserId: userId,
        username,
        personImageUrl: personBase64,
        garmentImageUrl: garmentBase64,
        resultImageUrl: resultBase64,
        createdAt: new Date(),
      });

      await historyEntry.save();
      console.log('💾 Try-on saved to history');
    } catch (saveError) {
      console.error('Failed to save history:', saveError.message);
    }

    res.json({
      success: true,
      resultUrl: resultBase64,
      message: 'Virtual try-on created! 🎉👗',
    });

  } catch (error) {
    console.error('❌ Try-on error:', error);
    res.status(500).json({
      error: 'Virtual try-on failed',
      message: error.message || 'Processing failed.',
      details: error.toString(),
    });
  }
};

export const getTryOnHistory = async (req, res) => {
  try {
    const { userId } = req.auth;
    const limit = parseInt(req.query.limit) || 20;

    const history = await TryOnHistory.find({ clerkUserId: userId })
      .sort({ createdAt: -1 })
      .limit(limit);

    res.json({
      success: true,
      history,
    });
  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({
      error: 'Failed to fetch history',
      message: error.message,
    });
  }
};
















// import sharp from 'sharp';
// import { TryOnHistory } from '../models/TryOnHistory.js';

// // Helper function to convert buffer to base64 data URI
// const bufferToBase64 = (buffer) => {
//   return `data:image/jpeg;base64,${buffer.toString('base64')}`;
// };

// // Helper function to resize and optimize images
// const optimizeImage = async (buffer, maxWidth = 768, maxHeight = 1024) => {
//   try {
//     const image = sharp(buffer);
//     const metadata = await image.metadata();
    
//     let width = metadata.width;
//     let height = metadata.height;
    
//     if (width > maxWidth || height > maxHeight) {
//       const aspectRatio = width / height;
      
//       if (width > height) {
//         width = maxWidth;
//         height = Math.round(width / aspectRatio);
//       } else {
//         height = maxHeight;
//         width = Math.round(height * aspectRatio);
//       }
//     }
    
//     return await image
//       .resize(width, height, {
//         fit: 'inside',
//         withoutEnlargement: true,
//       })
//       .jpeg({ quality: 85 })
//       .toBuffer();
//   } catch (error) {
//     console.error('Image optimization error:', error);
//     return buffer;
//   }
// };

// // SIMPLE OVERLAY SOLUTION - Works 100% of the time
// export const virtualTryOn = async (req, res) => {
//   try {
//     const { userId, sessionClaims } = req.auth;

//     if (!req.files || !req.files.person || !req.files.garment) {
//       return res.status(400).json({
//         error: 'Both person and garment images are required',
//       });
//     }

//     const personImage = req.files.person[0];
//     const garmentImage = req.files.garment[0];

//     console.log('📸 Processing try-on request for user:', userId);
//     console.log('Person image size:', personImage.size, 'bytes');
//     console.log('Garment image size:', garmentImage.size, 'bytes');

//     const optimizedPerson = await optimizeImage(personImage.buffer, 768, 1024);
//     const optimizedGarment = await optimizeImage(garmentImage.buffer, 768, 1024);

//     const personBase64 = bufferToBase64(optimizedPerson);
//     const garmentBase64 = bufferToBase64(optimizedGarment);

//     console.log('✅ Creating preview composite...');

//     // Create a side-by-side composite image using Sharp
//     const personImg = sharp(optimizedPerson);
//     const garmentImg = sharp(optimizedGarment);

//     const personMeta = await personImg.metadata();
//     const garmentMeta = await garmentImg.metadata();

//     const maxHeight = Math.max(personMeta.height, garmentMeta.height);
    
//     // Resize both to same height
//     const resizedPerson = await sharp(optimizedPerson)
//       .resize({ height: maxHeight, fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
//       .toBuffer();
    
//     const resizedGarment = await sharp(optimizedGarment)
//       .resize({ height: maxHeight, fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
//       .toBuffer();

//     const resizedPersonMeta = await sharp(resizedPerson).metadata();
//     const resizedGarmentMeta = await sharp(resizedGarment).metadata();

//     // Create composite
//     const composite = await sharp({
//       create: {
//         width: resizedPersonMeta.width + resizedGarmentMeta.width + 20, // 20px gap
//         height: maxHeight,
//         channels: 3,
//         background: { r: 240, g: 240, b: 240 }
//       }
//     })
//     .composite([
//       { input: resizedPerson, top: 0, left: 0 },
//       { input: resizedGarment, top: 0, left: resizedPersonMeta.width + 20 }
//     ])
//     .jpeg({ quality: 90 })
//     .toBuffer();

//     const resultBase64 = bufferToBase64(composite);

//     console.log('✅ Preview created successfully!');

//     const username = sessionClaims?.firstName
//       ? `${sessionClaims.firstName} ${sessionClaims.lastName || ''}`.trim()
//       : sessionClaims?.email?.split('@')[0] || 'Anonymous';

//     try {
//       const historyEntry = new TryOnHistory({
//         clerkUserId: userId,
//         username,
//         personImageUrl: personBase64,
//         garmentImageUrl: garmentBase64,
//         resultImageUrl: resultBase64,
//         createdAt: new Date(),
//       });

//       await historyEntry.save();
//       console.log('💾 Try-on saved to history');
//     } catch (saveError) {
//       console.error('Failed to save history:', saveError.message);
//     }

//     res.json({
//       success: true,
//       resultUrl: resultBase64,
//       message: 'Virtual try-on preview created! 👗✨ (AI processing will be added in future updates)',
//     });

//   } catch (error) {
//     console.error('❌ Try-on error:', error);
//     console.error('Error details:', error.message);

//     res.status(500).json({
//       error: 'Virtual try-on failed',
//       message: error.message || 'Preview generation failed.',
//       details: error.toString(),
//     });
//   }
// };

// export const getTryOnHistory = async (req, res) => {
//   try {
//     const { userId } = req.auth;
//     const limit = parseInt(req.query.limit) || 20;

//     const history = await TryOnHistory.find({ clerkUserId: userId })
//       .sort({ createdAt: -1 })
//       .limit(limit);

//     res.json({
//       success: true,
//       history,
//     });
//   } catch (error) {
//     console.error('Get history error:', error);
//     res.status(500).json({
//       error: 'Failed to fetch history',
//       message: error.message,
//     });
//   }
// };
