import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { postService } from '../services/postService';
import PostCard from '../components/PostCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Search, Sparkles, TrendingUp, Compass, PlusCircle } from 'lucide-react';

const Home = () => {
  const [latestPosts, setLatestPosts] = useState([]);
  const [popularPosts, setPopularPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const navigate = useNavigate();

  const categories = ['All', 'Tech', 'Coding', 'Design', 'Lifestyle', 'Business'];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [latestData, popularData] = await Promise.all([
          postService.getPosts({ category: activeCategory !== 'All' ? activeCategory : undefined }),
          postService.getPosts({ sort: 'popular' }),
        ]);
        setLatestPosts(latestData);
        setPopularPosts(popularData.slice(0, 3));
      } catch (err) {
        console.error('Failed to fetch home posts:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [activeCategory]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/posts?search=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.1)', padding: '0.4rem 1rem', borderRadius: '9999px', fontSize: '0.875rem', marginBottom: '1.5rem', border: '1px solid rgba(255,255,255,0.2)' }}>
            <Sparkles size={16} color="#60a5fa" /> The Modern Blogging Platform
          </div>
          <h1>Share Your Ideas. Inspire the World.</h1>
          <p>
            Join thousands of developers, designers, and creators sharing insights, code tutorials, and deep tech perspectives every day.
          </p>

          {/* Search Box */}
          <form onSubmit={handleSearchSubmit} style={{ maxWidth: '560px', margin: '0 auto 2rem', display: 'flex', gap: '0.5rem', background: 'white', padding: '0.4rem', borderRadius: '12px', boxShadow: '0 8px 24px rgba(0,0,0,0.3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', flex: 1, paddingLeft: '0.75rem', color: '#64748b' }}>
              <Search size={20} />
              <input
                type="text"
                placeholder="Search articles by title, content, or topic..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ border: 'none', outline: 'none', padding: '0.5rem 0.75rem', width: '100%', fontSize: '0.95rem', color: '#0f172a' }}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Search
            </button>
          </form>

          <div className="hero-buttons">
            <Link to="/posts" className="btn btn-primary">
              <Compass size={18} /> Explore Blogs
            </Link>
            <Link to="/create-post" className="btn btn-secondary">
              <PlusCircle size={18} /> Write a Post
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container main-content" style={{ marginTop: '3rem' }}>
        
        {/* Categories Bar */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`btn btn-sm ${activeCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
              style={{ borderRadius: '9999px', padding: '0.5rem 1.25rem' }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Popular Posts */}
        {activeCategory === 'All' && popularPosts.length > 0 && (
          <section style={{ marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: '1.6rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <TrendingUp size={22} color="#2563eb" /> Popular Trending Stories
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {popularPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        )}

        {/* Latest Posts */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.6rem' }}>
              {activeCategory === 'All' ? 'Latest Posts' : `${activeCategory} Articles`}
            </h2>
            <Link to="/posts" style={{ fontWeight: 600, fontSize: '0.95rem' }}>
              View All &rarr;
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner message="Fetching blog posts..." />
          ) : latestPosts.length === 0 ? (
            <div className="card" style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>
              <h3>No blog posts found.</h3>
              <p style={{ marginTop: '0.5rem' }}>Be the first to publish an article in this category!</p>
              <Link to="/create-post" className="btn btn-primary" style={{ marginTop: '1.25rem' }}>
                Create Post
              </Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {latestPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Home;
