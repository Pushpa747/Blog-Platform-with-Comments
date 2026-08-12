import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, LayoutDashboard, PlusCircle, User, LogOut, ShieldAlert, LogIn, UserPlus } from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-badge">B</span> BlogSphere
        </Link>

        <ul className="nav-links">
          <li>
            <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/posts" className={`nav-link ${isActive('/posts') ? 'active' : ''}`}>
              <BookOpen size={18} /> Explore
            </Link>
          </li>

          {isAuthenticated ? (
            <>
              <li>
                <Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}>
                  <LayoutDashboard size={18} /> Dashboard
                </Link>
              </li>
              <li>
                <Link to="/create-post" className={`nav-link ${isActive('/create-post') ? 'active' : ''}`}>
                  <PlusCircle size={18} /> Create Post
                </Link>
              </li>
              {isAdmin && (
                <li>
                  <Link to="/admin" className={`nav-link ${isActive('/admin') ? 'active' : ''}`} style={{ color: '#dc2626' }}>
                    <ShieldAlert size={18} /> Admin Panel
                  </Link>
                </li>
              )}
            </>
          ) : null}
        </ul>

        <div className="nav-user">
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <div className="avatar">{user?.username ? user.username[0].toUpperCase() : 'U'}</div>
                <span style={{ fontWeight: 600 }}>{user?.username}</span>
              </Link>
              <button onClick={handleLogout} className="btn btn-secondary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm">
                <LogIn size={16} /> Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                <UserPlus size={16} /> Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
