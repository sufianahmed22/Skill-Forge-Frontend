import React, { useState, useEffect } from 'react';
import API from '../../../api';
import { AlertTriangle, Send } from 'lucide-react';

const DiscussionForums = () => {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const res = await API.get('/forums');
        setPosts(res.data);
        setError(null);
      } catch (err) {
        console.error('Error fetching forum posts:', err);
        setError('Failed to load posts. Please try refreshing.');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handleAddPost = async () => {
    if (!newPost.trim()) return;

    try {
      setSubmitting(true);
      setError(null);
      const res = await API.post('/forums', { content: newPost.trim() });
      setPosts([res.data, ...posts]);
      setNewPost('');
    } catch (err) {
      console.error('Error adding post:', err);
      setError(err.response?.data?.message || 'Failed to post. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddPost();
    }
  };

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center bg-white rounded-lg shadow-md">
        <div className="text-purple-500">Loading discussions...</div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4 text-purple-600">Discussion Forums</h2>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 rounded text-red-700 flex items-center">
          <AlertTriangle className="w-4 h-4 mr-2" />
          {error}
        </div>
      )}

      <div className="mb-6">
        <div className="flex gap-2">
          <textarea
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Write your question or comment... (Press Enter to post)"
            className="flex-1 p-3 rounded border border-gray-300 bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none"
            rows={3}
            disabled={submitting}
          />
          <button
            onClick={handleAddPost}
            disabled={submitting || !newPost.trim()}
            className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white px-4 py-3 rounded flex items-center disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4 mr-1" />
            {submitting ? 'Posting...' : 'Post'}
          </button>
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          No discussions yet. Start the conversation!
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post._id} className="bg-gray-50 p-4 rounded-md border border-gray-200">
              <p>
                <span className="text-purple-600 font-medium">{post.user}:</span>{' '}
                {post.content}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                {post.date} • {post.replies} {post.replies === 1 ? 'reply' : 'replies'}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DiscussionForums;
