import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import LoadingSpinner from '../components/LoadingSpinner';
import { User, Mail, Shield, Save, CheckCircle, AlertCircle } from 'lucide-react';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const data = await authService.getProfile();
        setEmail(data.email || '');
        setBio(data.bio || '');
        setAvatarUrl(data.avatar_url || '');
      } catch (err) {
        setError('Failed to fetch profile.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setUpdating(true);

    try {
      const updated = await authService.updateProfile({ email, bio, avatar_url: avatarUrl });
      updateUser(updated);
      setMessage('Profile updated successfully!');
    } catch (err) {
      if (err.response && err.response.data && err.response.data.email) {
        setError(err.response.data.email);
      } else {
        setError('Failed to update profile.');
      }
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading user profile..." />;

  return (
    <div className="container main-content" style={{ marginTop: '3rem', maxWidth: '680px' }}>
      <div className="card" style={{ padding: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
          <div className="avatar" style={{ width: '72px', height: '72px', fontSize: '2rem' }}>
            {user?.username ? user.username[0].toUpperCase() : 'U'}
          </div>
          <div>
            <h1 style={{ fontSize: '1.8rem', color: '#0f172a', marginBottom: '0.25rem' }}>{user?.username}</h1>
            <span className={`badge ${user?.is_staff ? 'badge-business' : 'badge-tech'}`}>
              <Shield size={12} style={{ display: 'inline', marginRight: '4px' }} />
              {user?.is_staff ? 'Administrator' : 'Standard User'}
            </span>
          </div>
        </div>

        {message && (
          <div className="alert alert-success">
            <CheckCircle size={18} /> {message}
          </div>
        )}

        {error && (
          <div className="alert alert-danger">
            <AlertCircle size={18} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input
                type="text"
                className="form-control"
                style={{ paddingLeft: '2.5rem', background: '#f8fafc' }}
                value={user?.username || ''}
                disabled
              />
            </div>
            <small style={{ color: '#64748b', fontSize: '0.8rem', marginTop: '0.25rem', display: 'block' }}>
              Username cannot be changed after registration.
            </small>
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input
                type="email"
                className="form-control"
                style={{ paddingLeft: '2.5rem' }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Bio / About Me</label>
            <textarea
              className="form-control"
              placeholder="Tell readers a bit about yourself..."
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Avatar Image URL (Optional)</label>
            <input
              type="url"
              className="form-control"
              placeholder="https://images.unsplash.com/..."
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={updating} style={{ marginTop: '1rem' }}>
            {updating ? 'Saving...' : <><Save size={18} /> Update Profile</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
