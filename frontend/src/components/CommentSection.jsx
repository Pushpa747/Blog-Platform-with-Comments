import React, { useState, useEffect } from 'react';
import { commentService } from '../services/commentService';
import { useAuth } from '../context/AuthContext';
import { MessageSquare, Trash2, Send, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const CommentSection = ({ postId, postAuthorId }) => {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchComments = async () => {
    try {
      setLoading(true);
      const data = await commentService.getCommentsByPost(postId);
      setComments(data);
      setError('');
    } catch (err) {
      setError('Failed to load comments.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (postId) {
      fetchComments();
    }
  }, [postId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      setSubmitting(true);
      const created = await commentService.addComment(postId, newComment.trim());
      setComments([...comments, created]);
      setNewComment('');
    } catch (err) {
      alert('Failed to post comment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) return;

    try {
      await commentService.deleteComment(commentId);
      setComments(comments.filter((c) => c.id !== commentId));
    } catch (err) {
      alert('Failed to delete comment.');
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #e2e8f0' }}>
      <h3 style={{ fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <MessageSquare size={22} color="#2563eb" /> Comments ({comments.length})
      </h3>

      {/* Comment Form */}
      {isAuthenticated ? (
        <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
          <div className="form-group">
            <label className="form-label">Leave a comment as <strong>{user?.username}</strong></label>
            <textarea
              className="form-control"
              placeholder="What are your thoughts on this post?"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows={3}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={submitting || !newComment.trim()}>
            {submitting ? 'Posting...' : <><Send size={16} /> Post Comment</>}
          </button>
        </form>
      ) : (
        <div className="alert alert-danger" style={{ background: '#eff6ff', color: '#1d4ed8', borderColor: '#bfdbfe' }}>
          <AlertCircle size={18} />
          <span>
            Please <Link to="/login" style={{ textDecoration: 'underline', fontWeight: 600 }}>log in</Link> to leave a comment on this post.
          </span>
        </div>
      )}

      {/* Comments List */}
      {loading ? (
        <p style={{ color: '#64748b' }}>Loading comments...</p>
      ) : comments.length === 0 ? (
        <p style={{ color: '#64748b', fontStyle: 'italic' }}>No comments yet. Be the first to share your thoughts!</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {comments.map((comment) => {
            const canDelete = user && (user.id === comment.author?.id || user.id === postAuthorId || isAdmin);

            return (
              <div key={comment.id} className="card" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <div className="author-info">
                    <div className="avatar">
                      {comment.author?.username ? comment.author.username[0].toUpperCase() : 'U'}
                    </div>
                    <div>
                      <strong style={{ fontSize: '0.95rem', color: '#0f172a' }}>{comment.author?.username}</strong>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{formatDate(comment.created_at)}</div>
                    </div>
                  </div>

                  {canDelete && (
                    <button
                      onClick={() => handleDelete(comment.id)}
                      className="btn btn-secondary btn-sm"
                      style={{ color: '#dc2626', padding: '0.25rem 0.5rem' }}
                      title="Delete comment"
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
                <p style={{ color: '#334155', fontSize: '0.95rem', whiteSpace: 'pre-line' }}>
                  {comment.content}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CommentSection;
