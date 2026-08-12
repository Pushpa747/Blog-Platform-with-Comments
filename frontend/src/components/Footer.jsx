import React from 'react';

const Footer = () => {
  return (
    <footer style={{ background: '#0f172a', color: '#94a3b8', padding: '2.5rem 0', marginTop: 'auto', borderTop: '1px solid #1e293b' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h4 style={{ color: 'white', fontSize: '1.2rem', marginBottom: '0.25rem' }}>BlogSphere</h4>
          <p style={{ fontSize: '0.875rem' }}>Share your ideas. Inspire the world.</p>
        </div>
        <div style={{ fontSize: '0.85rem' }}>
          &copy; {new Date().getFullYear()} BlogSphere Full-Stack Application. Built with React & Django REST Framework.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
