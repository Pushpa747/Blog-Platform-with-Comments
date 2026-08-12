import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { postService } from '../services/postService';
import { useAuth } from '../context/AuthContext';
import CommentSection from '../components/CommentSection';
import LoadingSpinner from '../components/LoadingSpinner';
import { Calendar, Eye, Edit3, Trash2, ArrowLeft, User } from 'lucide-react';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        const data = await postService.getPostById(id);
        setPost(data);
        setError('');
      } catch (err) {
        setError('Blog post not found or server error.');
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this blog post? This action cannot be undone.')) {
      return;
    }

    try {
      await postService.deletePost(id);
      alert('Post deleted successfully.');
      navigate('/posts');
    } catch (err) {
      alert('Failed to delete post.');
    }
  };

  if (loading) return <LoadingSpinner message="Loading article..." />;

  if (error || !post) {
    return (
      <div className="container main-content" style={{ marginTop: '3rem' }}>
        <div className="alert alert-danger">{error || 'Post not found.'}</div>
        <Link to="/posts" className="btn btn-secondary">
          <ArrowLeft size={16} /> Back to All Posts
        </Link>
      </div>
    );
  }

  const isAuthor = user && (user.id === post.author?.id || user.username === post.author_username);
  const canModify = isAuthor || isAdmin;
  const defaultImg = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&q=80';

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="container main-content" style={{ marginTop: '2.5rem', maxWidth: '900px' }}>
      <Link to="/posts" className="btn btn-secondary btn-sm" style={{ marginBottom: '1.5rem' }}>
        <ArrowLeft size={16} /> Back to Posts
      </Link>

      <article className="card" style={{ padding: '2.5rem' }}>
        {/* Category & Actions Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <span className="badge badge-tech" style={{ fontSize: '0.85rem' }}>
            {post.category}
          </span>

          {canModify && (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Link to={`/edit-post/${post.id}`} className="btn btn-secondary btn-sm">
                <Edit3 size={15} /> Edit
              </Link>
              <button onClick={handleDelete} className="btn btn-danger btn-sm">
                <Trash2 size={15} /> Delete
              </button>
            </div>
          )}
        </div>

        {/* Title */}
        <h1 style={{ fontSize: '2.4rem', lineHeight: 1.25, marginBottom: '1.5rem', color: '#0f172a' }}>
          {post.title}
        </h1>

        {/* Author Meta Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div className="author-info" style={{ gap: '0.75rem' }}>
            <div className="avatar" style={{ width: '44px', height: '44px', fontSize: '1.1rem' }}>
              {post.author_username ? post.author_username[0].toUpperCase() : 'A'}
            </div>
            <div>
              <strong style={{ fontSize: '1.05rem', color: '#0f172a', display: 'block' }}>
                {post.author_username}
              </strong>
              <span style={{ fontSize: '0.85rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Calendar size={14} /> {formatDate(post.created_at)}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#64748b', fontSize: '0.9rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Eye size={16} /> {post.views} views
            </span>
          </div>
        </div>

        {/* Featured Image */}
        <div style={{ marginBottom: '2rem', borderRadius: '12px', overflow: 'hidden' }}>
          <img
            src={post.featured_image || defaultImg}
            alt={post.title}
            style={{ width: '100%', maxHeight: '420px', objectFit: 'cover' }}
            onError={(e) => { e.target.src = defaultImg; }}
          />
        </div>

        {/* Article Body Content */}
        <div style={{ fontSize: '1.1rem', lineHeight: 1.8, color: '#334155', whiteSpace: 'pre-line' }}>
          {post.content}
        </div>

        {/* Comments Section */}
        <CommentSection postId={post.id} postAuthorId={post.author?.id} />
      </article>
    </div>
  );
};

export default PostDetail;
