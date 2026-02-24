import { clerkClient } from '@clerk/clerk-sdk-node';
import { config } from '../config/config.js';

export const requireClerkAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      console.log('❌ Missing or malformed Authorization header');
      return res.status(401).json({ error: 'Missing Authorization header' });
    }

    const token = authHeader.split(' ')[1];
    console.log('🔍 Verifying Clerk token...');

    // Verify the token and get session claims
    const sessionClaims = await clerkClient.verifyToken(token, {
      secretKey: config.clerk.secretKey,
    });

    console.log('✅ Token verified for user:', sessionClaims.sub);

    // Fetch full user details from Clerk
    const user = await clerkClient.users.getUser(sessionClaims.sub);
    
    console.log('👤 User details:', {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.emailAddresses?.[0]?.emailAddress,
      imageUrl: user.imageUrl
    });

    // Set req.auth with BOTH userId and sessionClaims
    req.auth = {
      userId: sessionClaims.sub,
      sessionClaims: {
        ...sessionClaims,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.emailAddresses?.[0]?.emailAddress,
        imageUrl: user.imageUrl,
        fullName: user.fullName || `${user.firstName || ''} ${user.lastName || ''}`.trim(),
      },
    };

    next();
  } catch (err) {
    console.error('❌ Clerk auth error:', err.message);
    return res.status(401).json({ error: 'Invalid or expired token', details: err.message });
  }
};
