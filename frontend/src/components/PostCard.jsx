import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Eye, Calendar, ArrowRight } from 'lucide-react';

const PostCard = ({ post }) => {
  const getBadgeClass = (category) => {
    switch (category?.toLowerCase()) {
      case 'tech': return 'badge-tech';
      case 'coding': return 'badge-coding';
      case 'design': return 'badge-design';
      case 'lifestyle': return 'badge-lifestyle';
      case 'business': return 'badge-business';
      default: return 'badge-general';
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Truncate content to 120 chars for excerpt
  const excerpt = post.content.length > 130
    ? post.content.substring(0, 130) + '...'
    : post.content;

  const defaultImg = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80';

  return (
    <div className="card blog-card">
      <img
        src={post.featured_image || defaultImg}
        alt={post.title}
        className="blog-card-img"
        onError={(e) => { e.target.src = defaultImg; }}
      />
      <div className="blog-card-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <span className={`badge ${getBadgeClass(post.category)}`}>
            {post.category}
          </span>
          <span style={{ fontSize: '0.8rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Calendar size={14} /> {formatDate(post.created_at)}
          </span>
        </div>

        <h3 className="blog-card-title">
          <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </h3>

        <p className="blog-card-excerpt">{excerpt}</p>

        <div className="blog-card-footer">
          <div className="author-info">
            <div className="avatar">
              {post.author_username ? post.author_username[0].toUpperCase() : 'A'}
            </div>
            <span>{post.author_username || 'Author'}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: '#64748b' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Eye size={14} /> {post.views}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <MessageSquare size={14} /> {post.comments_count}
            </span>
          </div>
        </div>

        <div style={{ marginTop: '1rem', paddingTop: '0.75rem' }}>
          <Link to={`/posts/${post.id}`} className="btn btn-secondary btn-sm btn-block">
            Read More <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
