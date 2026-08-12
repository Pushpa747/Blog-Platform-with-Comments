import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { postService } from '../services/postService';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { FileText, CheckCircle, Edit, MessageSquare, PlusCircle, User, Compass, Eye, Trash2 } from 'lucide-react';

const UserDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const data = await postService.getUserDashboardStats();
      setStats(data);
    } catch (err) {
      console.error('Failed to load user dashboard stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleDelete = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    try {
      await postService.deletePost(postId);
      fetchStats();
    } catch (err) {
      alert('Failed to delete post.');
    }
  };

  if (loading) return <LoadingSpinner message="Loading dashboard..." />;

  return (
    <div className="container main-content" style={{ marginTop: '2.5rem' }}>
      {/* Header Banner */}
      <div style={{ background: 'linear-gradient(135deg, #1e293b, #0f172a)', color: 'white', padding: '2rem 2.5rem', borderRadius: '16px', marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ color: 'white', fontSize: '2rem', marginBottom: '0.5rem' }}>
            Welcome back, {stats?.username || user?.username}! 👋
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1rem' }}>
            Here is what's happening with your articles and comments today.
          </p>
        </div>
        <Link to="/create-post" className="btn btn-primary">
          <PlusCircle size={18} /> Write New Post
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: '#2563eb' }}>
            <FileText size={26} />
          </div>
          <div>
            <div className="stat-value">{stats?.total_posts || 0}</div>
            <div className="stat-label">Total Articles</div>
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon" style={{ background: '#16a34a' }}>
            <CheckCircle size={26} />
          </div>
          <div>
            <div className="stat-value">{stats?.published_posts || 0}</div>
            <div className="stat-label">Published Posts</div>
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon" style={{ background: '#d97706' }}>
            <Edit size={26} />
          </div>
          <div>
            <div className="stat-value">{stats?.draft_posts || 0}</div>
            <div className="stat-label">Draft Posts</div>
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon" style={{ background: '#9333ea' }}>
            <MessageSquare size={26} />
          </div>
          <div>
            <div className="stat-value">{stats?.total_comments || 0}</div>
            <div className="stat-label">Comments Received</div>
          </div>
        </div>
      </div>

      {/* Quick Action Navigation Bar */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '2.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Link to="/my-posts" className="btn btn-secondary btn-sm">
          <FileText size={16} /> Manage My Posts
        </Link>
        <Link to="/create-post" className="btn btn-secondary btn-sm">
          <PlusCircle size={16} /> Create Article
        </Link>
        <Link to="/profile" className="btn btn-secondary btn-sm">
          <User size={16} /> Profile Settings
        </Link>
        <Link to="/posts" className="btn btn-secondary btn-sm">
          <Compass size={16} /> Explore Feed
        </Link>
      </div>

      {/* Recent Activity Table */}
      <div className="card" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.4rem' }}>Your Recent Posts</h2>
          <Link to="/my-posts" style={{ fontWeight: 600, fontSize: '0.9rem' }}>
            View All ({stats?.total_posts || 0}) &rarr;
          </Link>
        </div>

        {!stats?.recent_posts || stats.recent_posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
            <p>You haven't written any posts yet.</p>
            <Link to="/create-post" className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }}>
              Create Your First Article
            </Link>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Views</th>
                  <th>Comments</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {stats.recent_posts.map((post) => (
                  <tr key={post.id}>
                    <td>
                      <Link to={`/posts/${post.id}`} style={{ fontWeight: 600, color: '#0f172a' }}>
                        {post.title}
                      </Link>
                    </td>
                    <td>
                      <span className="badge badge-tech">{post.category}</span>
                    </td>
                    <td>
                      {post.published ? (
                        <span className="badge badge-coding">Published</span>
                      ) : (
                        <span className="badge badge-lifestyle">Draft</span>
                      )}
                    </td>
                    <td>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                        <Eye size={14} /> {post.views}
                      </span>
                    </td>
                    <td>{post.comments_count}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <Link to={`/edit-post/${post.id}`} className="btn btn-secondary btn-sm" title="Edit">
                          <Edit size={14} />
                        </Link>
                        <button onClick={() => handleDelete(post.id)} className="btn btn-danger btn-sm" title="Delete">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
