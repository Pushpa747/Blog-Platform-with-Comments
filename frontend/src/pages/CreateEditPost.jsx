import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { postService } from '../services/postService';
import LoadingSpinner from '../components/LoadingSpinner';
import { ArrowLeft, Save, Send, AlertCircle } from 'lucide-react';

const CreateEditPost = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Tech');
  const [featuredImage, setFeaturedImage] = useState('');
  const [published, setPublished] = useState(true);

  const [loading, setLoading] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const categories = ['Tech', 'Coding', 'Design', 'Lifestyle', 'Business', 'General'];

  useEffect(() => {
    if (isEditMode) {
      const fetchPost = async () => {
        try {
          setLoading(true);
          const data = await postService.getPostById(id);
          setTitle(data.title);
          setContent(data.content);
          setCategory(data.category);
          setFeaturedImage(data.featured_image || '');
          setPublished(data.published);
        } catch (err) {
          setError('Failed to fetch post details for editing.');
        } finally {
          setLoading(false);
        }
      };
      fetchPost();
    }
  }, [id, isEditMode]);

  const handleSubmit = async (e, isPublished) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError('Title and Content fields are required.');
      return;
    }

    setError('');
    setSubmitting(true);

    const postData = {
      title: title.trim(),
      content: content.trim(),
      category,
      featured_image: featuredImage.trim(),
      published: isPublished,
    };

    try {
      if (isEditMode) {
        await postService.updatePost(id, postData);
        alert('Post updated successfully!');
        navigate(`/posts/${id}`);
      } else {
        const created = await postService.createPost(postData);
        alert(isPublished ? 'Post published successfully!' : 'Draft saved successfully!');
        navigate(`/posts/${created.id}`);
      }
    } catch (err) {
      if (err.response && err.response.data) {
        setError(JSON.stringify(err.response.data));
      } else {
        setError('An error occurred while saving the post.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading article editor..." />;

  return (
    <div className="container main-content" style={{ marginTop: '2.5rem', maxWidth: '850px' }}>
      <Link to={isEditMode ? `/posts/${id}` : '/dashboard'} className="btn btn-secondary btn-sm" style={{ marginBottom: '1.5rem' }}>
        <ArrowLeft size={16} /> Cancel & Return
      </Link>

      <div className="card" style={{ padding: '2.5rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
          {isEditMode ? 'Edit Article' : 'Create New Article'}
        </h1>
        <p style={{ color: '#64748b', marginBottom: '2rem' }}>
          Fill in the details below to publish your article or save it as a draft.
        </p>

        {error && (
          <div className="alert alert-danger">
            <AlertCircle size={18} /> {error}
          </div>
        )}

        <form>
          <div className="form-group">
            <label className="form-label">Article Title *</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Master React and Django REST Framework in 2026"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            <div className="form-group">
              <label className="form-label">Category *</label>
              <select
                className="form-control"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Featured Image URL (Optional)</label>
              <input
                type="url"
                className="form-control"
                placeholder="https://images.unsplash.com/photo-..."
                value={featuredImage}
                onChange={(e) => setFeaturedImage(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Content *</label>
            <textarea
              className="form-control"
              placeholder="Write your article content here..."
              rows={12}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>

          {/* Form Action Buttons */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={(e) => handleSubmit(e, false)}
              disabled={submitting}
            >
              <Save size={18} /> Save as Draft
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={(e) => handleSubmit(e, true)}
              disabled={submitting}
            >
              <Send size={18} /> {isEditMode ? 'Update & Publish' : 'Publish Article'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEditPost;
