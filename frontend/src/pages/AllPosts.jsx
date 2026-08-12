import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { postService } from '../services/postService';
import PostCard from '../components/PostCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Search, Filter, ArrowUpDown } from 'lucide-react';

const AllPosts = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [sort, setSort] = useState(searchParams.get('sort') || 'latest');

  const categories = ['All', 'Tech', 'Coding', 'Design', 'Lifestyle', 'Business', 'General'];

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const params = {};
        if (searchQuery) params.search = searchQuery;
        if (category !== 'All') params.category = category;
        if (sort) params.sort = sort;

        const data = await postService.getPosts(params);
        setPosts(data);
      } catch (err) {
        console.error('Failed to fetch posts:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, [searchQuery, category, sort]);

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val) {
      searchParams.set('search', val);
    } else {
      searchParams.delete('search');
    }
    setSearchParams(searchParams);
  };

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    if (cat !== 'All') {
      searchParams.set('category', cat);
    } else {
      searchParams.delete('category');
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="container main-content" style={{ marginTop: '2.5rem' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>Explore Blog Posts</h1>
        <p style={{ color: '#64748b' }}>Discover perspectives, technical deep-dives, and creative stories.</p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="card" style={{ padding: '1.25rem', marginBottom: '2.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', alignItems: 'center' }}>
          
          {/* Search Box */}
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
            <input
              type="text"
              placeholder="Search posts..."
              className="form-control"
              style={{ paddingLeft: '2.4rem' }}
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>

          {/* Category Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Filter size={18} color="#64748b" />
            <select
              className="form-control"
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  Category: {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ArrowUpDown size={18} color="#64748b" />
            <select
              className="form-control"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="latest">Sort: Newest First</option>
              <option value="popular">Sort: Most Popular</option>
              <option value="oldest">Sort: Oldest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Posts Display Grid */}
      {loading ? (
        <LoadingSpinner message="Searching posts..." />
      ) : posts.length === 0 ? (
        <div className="card" style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>
          <h3>No matching posts found.</h3>
          <p style={{ marginTop: '0.5rem' }}>Try broadening your search terms or clearing filters.</p>
          <button
            onClick={() => { setSearchQuery(''); setCategory('All'); setSort('latest'); }}
            className="btn btn-secondary"
            style={{ marginTop: '1.25rem' }}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};

export default AllPosts;
