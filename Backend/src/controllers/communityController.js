import { CommunityPost } from '../models/CommunityPost.js';

// Get all posts
export const getPosts = async (req, res) => {
  try {
    const posts = await CommunityPost.find()
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({
      success: true,
      posts,
    });
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({
      error: 'Failed to fetch posts',
      message: error.message,
    });
  }
};

// Create new post
export const createPost = async (req, res) => {
  try {
    const { caption, imageUrl, tags } = req.body;
    const { userId, sessionClaims } = req.auth;

    console.log('📝 Creating post with auth:', { userId, sessionClaims });

    if (!caption) {
      return res.status(400).json({ error: 'Caption is required' });
    }

    // Extract user info from Clerk session with multiple fallbacks
    let username = 'Anonymous';
    
    if (sessionClaims?.firstName) {
      username = `${sessionClaims.firstName} ${sessionClaims.lastName || ''}`.trim();
    } else if (sessionClaims?.fullName) {
      username = sessionClaims.fullName;
    } else if (sessionClaims?.email) {
      username = sessionClaims.email.split('@')[0];
    }
    
    const userImage = sessionClaims?.imageUrl || null;

    console.log('✅ Extracted:', { username, userImage });

    const newPost = new CommunityPost({
      clerkUserId: userId,
      username,
      userImage,
      caption,
      imageUrl: imageUrl || null,
      tags: tags || [],
      likes: [],
      comments: [],
    });

    await newPost.save();

    res.status(201).json({
      success: true,
      post: newPost,
      message: 'Post created successfully!',
    });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({
      error: 'Failed to create post',
      message: error.message,
    });
  }
};

// Update post
export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { caption, imageUrl, tags } = req.body;
    const { userId } = req.auth;

    const post = await CommunityPost.findById(id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    if (post.clerkUserId !== userId) {
      return res.status(403).json({ error: 'Not authorized to update this post' });
    }

    if (caption) post.caption = caption;
    if (imageUrl !== undefined) post.imageUrl = imageUrl;
    if (tags) post.tags = tags;

    await post.save();

    res.json({
      success: true,
      post,
      message: 'Post updated successfully!',
    });
  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({
      error: 'Failed to update post',
      message: error.message,
    });
  }
};

// Like/Unlike post
export const likePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.auth;

    const post = await CommunityPost.findById(id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const likeIndex = post.likes.indexOf(userId);
    
    if (likeIndex > -1) {
      post.likes.splice(likeIndex, 1);
    } else {
      post.likes.push(userId);
    }

    await post.save();

    res.json({
      success: true,
      post,
      liked: likeIndex === -1,
      message: likeIndex === -1 ? 'Post liked!' : 'Post unliked!',
    });
  } catch (error) {
    console.error('Like post error:', error);
    res.status(500).json({
      error: 'Failed to like post',
      message: error.message,
    });
  }
};

// Add comment
export const addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;
    const { userId, sessionClaims } = req.auth;

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ error: 'Comment text is required' });
    }

    const post = await CommunityPost.findById(id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    // Extract user info with fallbacks
    let username = 'Anonymous';
    
    if (sessionClaims?.firstName) {
      username = `${sessionClaims.firstName} ${sessionClaims.lastName || ''}`.trim();
    } else if (sessionClaims?.fullName) {
      username = sessionClaims.fullName;
    } else if (sessionClaims?.email) {
      username = sessionClaims.email.split('@')[0];
    }
    
    const userImage = sessionClaims?.imageUrl || null;

    const newComment = {
      clerkUserId: userId,
      username,
      userImage,
      text: text.trim(),
      likes: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    post.comments.push(newComment);
    await post.save();

    res.status(201).json({
      success: true,
      comment: newComment,
      post,
      message: 'Comment added!',
    });
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({
      error: 'Failed to add comment',
      message: error.message,
    });
  }
};

// Update comment
export const updateComment = async (req, res) => {
  try {
    const { id, commentId } = req.params;
    const { text } = req.body;
    const { userId } = req.auth;

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ error: 'Comment text is required' });
    }

    const post = await CommunityPost.findById(id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const comment = post.comments.id(commentId);
    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    if (comment.clerkUserId !== userId) {
      return res.status(403).json({ error: 'Not authorized to update this comment' });
    }

    comment.text = text.trim();
    comment.updatedAt = new Date();
    await post.save();

    res.json({
      success: true,
      comment,
      post,
      message: 'Comment updated successfully!',
    });
  } catch (error) {
    console.error('Update comment error:', error);
    res.status(500).json({
      error: 'Failed to update comment',
      message: error.message,
    });
  }
};

// Like/Unlike comment
export const likeComment = async (req, res) => {
  try {
    const { id, commentId } = req.params;
    const { userId } = req.auth;

    const post = await CommunityPost.findById(id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const comment = post.comments.id(commentId);
    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    const likeIndex = comment.likes.indexOf(userId);
    
    if (likeIndex > -1) {
      comment.likes.splice(likeIndex, 1);
    } else {
      comment.likes.push(userId);
    }

    await post.save();

    res.json({
      success: true,
      comment,
      post,
      liked: likeIndex === -1,
      message: likeIndex === -1 ? 'Comment liked!' : 'Comment unliked!',
    });
  } catch (error) {
    console.error('Like comment error:', error);
    res.status(500).json({
      error: 'Failed to like comment',
      message: error.message,
    });
  }
};

// Delete post
export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId } = req.auth;

    const post = await CommunityPost.findById(id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    if (post.clerkUserId !== userId) {
      return res.status(403).json({ error: 'Not authorized to delete this post' });
    }

    await CommunityPost.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Post deleted successfully!',
    });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({
      error: 'Failed to delete post',
      message: error.message,
    });
  }
};

// Delete comment
export const deleteComment = async (req, res) => {
  try {
    const { id, commentId } = req.params;
    const { userId } = req.auth;

    const post = await CommunityPost.findById(id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const comment = post.comments.id(commentId);
    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    if (comment.clerkUserId !== userId) {
      return res.status(403).json({ error: 'Not authorized to delete this comment' });
    }

    post.comments.pull(commentId);
    await post.save();

    res.json({
      success: true,
      post,
      message: 'Comment deleted successfully!',
    });
  } catch (error) {
    console.error('Delete comment error:', error);
    res.status(500).json({
      error: 'Failed to delete comment',
      message: error.message,
    });
  }
};
