import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { postService } from '../services/postService';
import LoadingSpinner from '../components/LoadingSpinner';
import { PlusCircle, Eye, Edit3, Trash2, Calendar, FileText } from 'lucide-react';

const MyPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyPosts = async () => {
    try {
      setLoading(true);
      const data = await postService.getMyPosts();
      setPosts(data);
    } catch (err) {
      console.error('Failed to load my posts:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyPosts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this article?')) return;
    try {
      await postService.deletePost(id);
      setPosts(posts.filter((p) => p.id !== id));
    } catch (err) {
      alert('Failed to delete post.');
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loading) return <LoadingSpinner message="Loading your articles..." />;

  return (
    <div className="container main-content" style={{ marginTop: '2.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>My Articles ({posts.length})</h1>
          <p style={{ color: '#64748b' }}>Manage, edit, or remove your published articles and drafts.</p>
        </div>
        <Link to="/create-post" className="btn btn-primary">
          <PlusCircle size={18} /> Create New Article
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="card" style={{ padding: '3.5rem', textAlign: 'center', color: '#64748b' }}>
          <FileText size={48} color="#94a3b8" style={{ marginBottom: '1rem' }} />
          <h3>No articles published yet.</h3>
          <p style={{ marginTop: '0.5rem' }}>Start sharing your knowledge with the BlogSphere community.</p>
          <Link to="/create-post" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
            Write Your First Post
          </Link>
        </div>
      ) : (
        <div className="card" style={{ padding: '1.5rem' }}>
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Views</th>
                  <th>Comments</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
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
                      <span style={{ fontSize: '0.85rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                        <Calendar size={14} /> {formatDate(post.created_at)}
                      </span>
                    </td>
                    <td>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                        <Eye size={14} /> {post.views}
                      </span>
                    </td>
                    <td>{post.comments_count}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <Link to={`/posts/${post.id}`} className="btn btn-secondary btn-sm" title="View">
                          <Eye size={14} />
                        </Link>
                        <Link to={`/edit-post/${post.id}`} className="btn btn-secondary btn-sm" title="Edit">
                          <Edit3 size={14} />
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
        </div>
      )}
    </div>
  );
};

export default MyPosts;
