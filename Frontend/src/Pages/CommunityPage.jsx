import React, { useState, useEffect } from 'react';
import { useAuth, useUser } from '@clerk/clerk-react';
import {
  FiHeart,
  FiMessageCircle,
  FiSend,
  FiTrash2,
  FiPlus,
  FiEdit2,
  FiImage,
} from 'react-icons/fi';
import { AiOutlineClose } from 'react-icons/ai';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const CommunityPage = () => {
  const { getToken, isSignedIn, userId } = useAuth();
  const { user } = useUser();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [editingComment, setEditingComment] = useState(null);
  const [editCommentText, setEditCommentText] = useState('');

  // Create/Edit post form
  const [formData, setFormData] = useState({
    caption: '',
    imageUrl: '',
    tags: '',
  });

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/community`);
      const data = await res.json();
      
      if (data.success) {
        setPosts(data.posts);
      }
    } catch (err) {
      console.error('Failed to fetch posts:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();

    if (!isSignedIn) {
      alert('Please sign in to create a post');
      return;
    }

    try {
      const token = await getToken();
      const res = await fetch(`${API_BASE}/api/community`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          caption: formData.caption,
          imageUrl: formData.imageUrl || null,
          tags: formData.tags ? formData.tags.split(',').map(t => t.trim()) : [],
        }),
      });

      const data = await res.json();

      if (data.success) {
        setPosts([data.post, ...posts]);
        setShowCreateModal(false);
        setFormData({ caption: '', imageUrl: '', tags: '' });
      }
    } catch (err) {
      console.error('Failed to create post:', err);
      alert('Failed to create post');
    }
  };

  const handleEditPost = (post) => {
    setEditingPost(post);
    setFormData({
      caption: post.caption,
      imageUrl: post.imageUrl || '',
      tags: post.tags.join(', '),
    });
    setShowEditModal(true);
  };

  const handleUpdatePost = async (e) => {
    e.preventDefault();

    if (!editingPost) return;

    try {
      const token = await getToken();
      const res = await fetch(`${API_BASE}/api/community/${editingPost._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          caption: formData.caption,
          imageUrl: formData.imageUrl || null,
          tags: formData.tags ? formData.tags.split(',').map(t => t.trim()) : [],
        }),
      });

      const data = await res.json();

      if (data.success) {
        setPosts(posts.map(p => p._id === editingPost._id ? data.post : p));
        setShowEditModal(false);
        setEditingPost(null);
        setFormData({ caption: '', imageUrl: '', tags: '' });
      }
    } catch (err) {
      console.error('Failed to update post:', err);
      alert('Failed to update post');
    }
  };

  const handleLike = async (postId) => {
    if (!isSignedIn) {
      alert('Please sign in to like posts');
      return;
    }

    try {
      const token = await getToken();
      const res = await fetch(`${API_BASE}/api/community/${postId}/like`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setPosts(posts.map(p => p._id === postId ? data.post : p));
        if (selectedPost && selectedPost._id === postId) {
          setSelectedPost(data.post);
        }
      }
    } catch (err) {
      console.error('Failed to like post:', err);
    }
  };

  const handleAddComment = async (postId) => {
    if (!isSignedIn) {
      alert('Please sign in to comment');
      return;
    }

    if (!commentText.trim()) return;

    try {
      const token = await getToken();
      const res = await fetch(`${API_BASE}/api/community/${postId}/comment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text: commentText }),
      });

      const data = await res.json();

      if (data.success) {
        setPosts(posts.map(p => p._id === postId ? data.post : p));
        setSelectedPost(data.post);
        setCommentText('');
      }
    } catch (err) {
      console.error('Failed to add comment:', err);
    }
  };

  const handleUpdateComment = async (postId, commentId) => {
    if (!editCommentText.trim()) return;

    try {
      const token = await getToken();
      const res = await fetch(`${API_BASE}/api/community/${postId}/comment/${commentId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text: editCommentText }),
      });

      const data = await res.json();

      if (data.success) {
        setPosts(posts.map(p => p._id === postId ? data.post : p));
        setSelectedPost(data.post);
        setEditingComment(null);
        setEditCommentText('');
      }
    } catch (err) {
      console.error('Failed to update comment:', err);
    }
  };

  const handleLikeComment = async (postId, commentId) => {
    if (!isSignedIn) {
      alert('Please sign in to like comments');
      return;
    }

    try {
      const token = await getToken();
      const res = await fetch(`${API_BASE}/api/community/${postId}/comment/${commentId}/like`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setPosts(posts.map(p => p._id === postId ? data.post : p));
        setSelectedPost(data.post);
      }
    } catch (err) {
      console.error('Failed to like comment:', err);
    }
  };

  const handleDeletePost = async (postId) => {
    if (!confirm('Are you sure you want to delete this post?')) return;

    try {
      const token = await getToken();
      const res = await fetch(`${API_BASE}/api/community/${postId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setPosts(posts.filter(p => p._id !== postId));
        if (selectedPost && selectedPost._id === postId) {
          setSelectedPost(null);
        }
      }
    } catch (err) {
      console.error('Failed to delete post:', err);
    }
  };

  const handleDeleteComment = async (postId, commentId) => {
    if (!confirm('Are you sure you want to delete this comment?')) return;

    try {
      const token = await getToken();
      const res = await fetch(`${API_BASE}/api/community/${postId}/comment/${commentId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (data.success) {
        setPosts(posts.map(p => p._id === postId ? data.post : p));
        setSelectedPost(data.post);
      }
    } catch (err) {
      console.error('Failed to delete comment:', err);
    }
  };

  const formatTimeAgo = (timestamp) => {
    const seconds = Math.floor((new Date() - new Date(timestamp)) / 1000);
    
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#1A0520] to-[#0A0A0A] text-white pt-24 pb-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-playfair font-bold bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] bg-clip-text text-transparent mb-2">
              Join the Runway
            </h1>
            <p className="text-gray-400 font-montserrat">
              Share your style with the community
            </p>
          </div>
          {isSignedIn && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-6 py-3 bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] rounded-xl font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <FiPlus /> New Post
            </button>
          )}
        </div>

        {/* Posts Feed */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-12 h-12 border-4 border-[#FF10F0] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-400">No posts yet</p>
            <p className="text-gray-500 mt-2">Be the first to share your style!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => {
              const isLiked = isSignedIn && post.likes.includes(userId);
              const isOwner = isSignedIn && post.clerkUserId === userId;

              return (
                <div
                  key={post._id}
                  className="bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10 hover:border-[#FF10F0]/50 transition-all"
                >
                  {/* Post Header */}
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {post.userImage ? (
                        <img
                          src={post.userImage}
                          alt={post.username}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] flex items-center justify-center text-white font-bold">
                          {post.username[0].toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="font-semibold">{post.username}</p>
                        <p className="text-xs text-gray-400">{formatTimeAgo(post.createdAt)}</p>
                      </div>
                    </div>
                    {isOwner && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditPost(post)}
                          className="text-gray-400 hover:text-[#00D4FF] transition-colors"
                          title="Edit post"
                        >
                          <FiEdit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleDeletePost(post._id)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                          title="Delete post"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Post Image */}
                  {post.imageUrl && (
                    <div className="relative w-full bg-black/20">
                      <img
                        src={post.imageUrl}
                        alt="Post"
                        className="w-full max-h-[500px] object-contain"
                      />
                    </div>
                  )}

                  {/* Post Content */}
                  <div className="p-4">
                    <p className="mb-3 whitespace-pre-wrap">{post.caption}</p>

                    {post.tags && post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-3">
                        {post.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-white/10 rounded-lg text-xs text-[#00D4FF]"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-4 pt-3 border-t border-white/10">
                      <button
                        onClick={() => handleLike(post._id)}
                        className={`flex items-center gap-2 transition-colors ${
                          isLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
                        }`}
                      >
                        <FiHeart className={isLiked ? 'fill-current' : ''} />
                        <span>{post.likes.length}</span>
                      </button>
                      <button
                        onClick={() => setSelectedPost(post)}
                        className="flex items-center gap-2 text-gray-400 hover:text-[#00D4FF] transition-colors"
                      >
                        <FiMessageCircle />
                        <span>{post.comments.length}</span>
                      </button>
                    </div>

                    {/* Comments Preview */}
                    {post.comments.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-white/10">
                        <button
                          onClick={() => setSelectedPost(post)}
                          className="text-sm text-gray-400 hover:text-white"
                        >
                          View all {post.comments.length} comments
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Create Post Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-[#1A0520] rounded-2xl p-6 max-w-lg w-full border border-white/10">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-playfair font-bold">Create Post</h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <AiOutlineClose size={24} />
                </button>
              </div>

              <form onSubmit={handleCreatePost} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Caption *</label>
                  <textarea
                    value={formData.caption}
                    onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
                    required
                    rows="4"
                    className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
                    placeholder="Share your style story..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                    <FiImage /> Image URL
                  </label>
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
                    placeholder="https://example.com/image.jpg"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Tip: Upload to Imgur, Cloudinary, or use direct image URLs
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
                    placeholder="fashion, style, ootd"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 px-4 py-3 bg-white/10 hover:bg-white/20 rounded-lg font-semibold transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  >
                    Post
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Edit Post Modal */}
        {showEditModal && editingPost && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-[#1A0520] rounded-2xl p-6 max-w-lg w-full border border-white/10">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-playfair font-bold">Edit Post</h2>
                <button
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingPost(null);
                  }}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <AiOutlineClose size={24} />
                </button>
              </div>

              <form onSubmit={handleUpdatePost} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Caption *</label>
                  <textarea
                    value={formData.caption}
                    onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
                    required
                    rows="4"
                    className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
                    placeholder="Share your style story..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                    <FiImage /> Image URL
                  </label>
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
                    placeholder="fashion, style, ootd"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowEditModal(false);
                      setEditingPost(null);
                    }}
                    className="flex-1 px-4 py-3 bg-white/10 hover:bg-white/20 rounded-lg font-semibold transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  >
                    Update
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Comments Modal */}
        {selectedPost && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-[#1A0520] rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto border border-white/10">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-playfair font-bold">Comments</h2>
                <button
                  onClick={() => {
                    setSelectedPost(null);
                    setEditingComment(null);
                  }}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <AiOutlineClose size={24} />
                </button>
              </div>

              {/* Comments List */}
              <div className="space-y-4 mb-6">
                {selectedPost.comments.length === 0 ? (
                  <p className="text-gray-400 text-center py-8">No comments yet</p>
                ) : (
                  selectedPost.comments.map((comment) => {
                    const isCommentLiked = isSignedIn && comment.likes.includes(userId);
                    const isCommentOwner = isSignedIn && comment.clerkUserId === userId;

                    return (
                      <div key={comment._id} className="flex gap-3">
                        {comment.userImage ? (
                          <img
                            src={comment.userImage}
                            alt={comment.username}
                            className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                            {comment.username[0].toUpperCase()}
                          </div>
                        )}
                        <div className="flex-1">
                          <div className="bg-white/10 rounded-lg p-3">
                            <p className="font-semibold text-sm">{comment.username}</p>
                            {editingComment === comment._id ? (
                              <div className="mt-2">
                                <input
                                  type="text"
                                  value={editCommentText}
                                  onChange={(e) => setEditCommentText(e.target.value)}
                                  className="w-full px-3 py-2 bg-white/10 border border-white/10 rounded text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
                                />
                                <div className="flex gap-2 mt-2">
                                  <button
                                    onClick={() => handleUpdateComment(selectedPost._id, comment._id)}
                                    className="px-3 py-1 bg-[#00D4FF] rounded text-sm hover:opacity-90"
                                  >
                                    Save
                                  </button>
                                  <button
                                    onClick={() => {
                                      setEditingComment(null);
                                      setEditCommentText('');
                                    }}
                                    className="px-3 py-1 bg-white/10 rounded text-sm hover:bg-white/20"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <p className="text-sm mt-1">{comment.text}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-3 mt-1 ml-3">
                            <p className="text-xs text-gray-500">
                              {formatTimeAgo(comment.createdAt)}
                            </p>
                            <button
                              onClick={() => handleLikeComment(selectedPost._id, comment._id)}
                              className={`flex items-center gap-1 text-xs ${
                                isCommentLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                              }`}
                            >
                              <FiHeart className={isCommentLiked ? 'fill-current' : ''} size={12} />
                              {comment.likes.length > 0 && <span>{comment.likes.length}</span>}
                            </button>
                            {isCommentOwner && !editingComment && (
                              <>
                                <button
                                  onClick={() => {
                                    setEditingComment(comment._id);
                                    setEditCommentText(comment.text);
                                  }}
                                  className="text-xs text-gray-500 hover:text-[#00D4FF]"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => handleDeleteComment(selectedPost._id, comment._id)}
                                  className="text-xs text-gray-500 hover:text-red-500"
                                >
                                  Delete
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Add Comment */}
              {isSignedIn && (
                <div className="sticky bottom-0 bg-[#1A0520] pt-4 border-t border-white/10">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Add a comment..."
                      className="flex-1 px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleAddComment(selectedPost._id);
                        }
                      }}
                    />
                    <button
                      onClick={() => handleAddComment(selectedPost._id)}
                      className="px-4 py-2 bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] rounded-lg hover:opacity-90 transition-opacity"
                    >
                      <FiSend />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityPage;
