import React, { useState, useEffect } from 'react';
import { postService } from '../services/postService';
import { commentService } from '../services/commentService';
import { authService } from '../services/authService';
import LoadingSpinner from '../components/LoadingSpinner';
import { Shield, Users, FileText, MessageSquare, Trash2, Calendar, CheckCircle } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [statsRes, usersRes, postsRes, commentsRes] = await Promise.all([
        postService.getAdminStats(),
        authService.getAdminUsers(),
        postService.getAdminPosts(),
        commentService.getAdminComments(),
      ]);

      setStats(statsRes);
      setUsers(usersRes);
      setPosts(postsRes);
      setComments(commentsRes);
    } catch (err) {
      console.error('Failed to load admin dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleDeletePost = async (postId) => {
    if (!window.confirm('ADMIN ACTION: Delete this blog post permanently?')) return;
    try {
      await postService.deleteAdminPost(postId);
      setPosts(posts.filter((p) => p.id !== postId));
      if (stats) setStats({ ...stats, total_posts: stats.total_posts - 1 });
    } catch (err) {
      alert('Failed to delete post.');
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('ADMIN ACTION: Delete this comment permanently?')) return;
    try {
      await commentService.deleteAdminComment(commentId);
      setComments(comments.filter((c) => c.id !== commentId));
      if (stats) setStats({ ...stats, total_comments: stats.total_comments - 1 });
    } catch (err) {
      alert('Failed to delete comment.');
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loading) return <LoadingSpinner message="Loading Admin Dashboard..." />;

  return (
    <div className="container main-content" style={{ marginTop: '2.5rem' }}>
      {/* Header Banner */}
      <div style={{ background: 'linear-gradient(135deg, #7f1d1d, #991b1b)', color: 'white', padding: '2rem 2.5rem', borderRadius: '16px', marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <Shield size={28} color="#fca5a5" />
          <h1 style={{ color: 'white', fontSize: '2.2rem' }}>Admin Control Center</h1>
        </div>
        <p style={{ color: '#fecaca', fontSize: '1rem' }}>
          Manage user accounts, moderate articles, remove inappropriate comments, and oversee platform analytics.
        </p>
      </div>

      {/* Admin Stats Grid */}
      <div className="stats-grid">
        <div className="card stat-card">
          <div className="stat-icon" style={{ background: '#2563eb' }}>
            <Users size={26} />
          </div>
          <div>
            <div className="stat-value">{stats?.total_users || 0}</div>
            <div className="stat-label">Total Users</div>
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon" style={{ background: '#16a34a' }}>
            <FileText size={26} />
          </div>
          <div>
            <div className="stat-value">{stats?.total_posts || 0}</div>
            <div className="stat-label">Total Posts</div>
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon" style={{ background: '#0284c7' }}>
            <CheckCircle size={26} />
          </div>
          <div>
            <div className="stat-value">{stats?.published_posts || 0}</div>
            <div className="stat-label">Published Posts</div>
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon" style={{ background: '#9333ea' }}>
            <MessageSquare size={26} />
          </div>
          <div>
            <div className="stat-value">{stats?.total_comments || 0}</div>
            <div className="stat-label">Total Comments</div>
          </div>
        </div>
      </div>

      {/* Section Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <button
          onClick={() => setActiveTab('users')}
          className={`btn ${activeTab === 'users' ? 'btn-primary' : 'btn-secondary'}`}
        >
          <Users size={16} /> Users ({users.length})
        </button>
        <button
          onClick={() => setActiveTab('posts')}
          className={`btn ${activeTab === 'posts' ? 'btn-primary' : 'btn-secondary'}`}
        >
          <FileText size={16} /> Posts ({posts.length})
        </button>
        <button
          onClick={() => setActiveTab('comments')}
          className={`btn ${activeTab === 'comments' ? 'btn-primary' : 'btn-secondary'}`}
        >
          <MessageSquare size={16} /> Comments ({comments.length})
        </button>
      </div>

      {/* Tab Content */}
      <div className="card" style={{ padding: '1.5rem' }}>
        {activeTab === 'users' && (
          <div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>All Registered Users</h3>
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Joined Date</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td style={{ fontWeight: 600 }}>{u.username}</td>
                      <td>{u.email || 'N/A'}</td>
                      <td>
                        <span style={{ fontSize: '0.85rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                          <Calendar size={14} /> {formatDate(u.date_joined)}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${u.is_staff ? 'badge-business' : 'badge-general'}`}>
                          {u.is_staff ? 'Admin' : 'Normal User'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'posts' && (
          <div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>All Blog Posts (Admin Moderation)</h3>
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.map((p) => (
                    <tr key={p.id}>
                      <td style={{ fontWeight: 600 }}>{p.title}</td>
                      <td>{p.author_username}</td>
                      <td>
                        <span className="badge badge-tech">{p.category}</span>
                      </td>
                      <td>
                        {p.published ? (
                          <span className="badge badge-coding">Published</span>
                        ) : (
                          <span className="badge badge-lifestyle">Draft</span>
                        )}
                      </td>
                      <td>{formatDate(p.created_at)}</td>
                      <td>
                        <button onClick={() => handleDeletePost(p.id)} className="btn btn-danger btn-sm">
                          <Trash2 size={14} /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'comments' && (
          <div>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>All Comments (Admin Moderation)</h3>
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Author</th>
                    <th>On Article</th>
                    <th>Comment Text</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {comments.map((c) => (
                    <tr key={c.id}>
                      <td style={{ fontWeight: 600 }}>{c.author?.username || c.author_username}</td>
                      <td style={{ color: '#2563eb' }}>{c.post_title}</td>
                      <td style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {c.content}
                      </td>
                      <td>{formatDate(c.created_at)}</td>
                      <td>
                        <button onClick={() => handleDeleteComment(c.id)} className="btn btn-danger btn-sm">
                          <Trash2 size={14} /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
