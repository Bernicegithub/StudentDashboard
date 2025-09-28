// src/components/Layout.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Layout = ({ children }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  const headerStyle = {
    backgroundColor: 'white',
    borderBottom: '1px solid #ddd',
    padding: '15px 0'
  };

  const navStyle = {
    display: 'flex',
    gap: '15px',
    alignItems: 'center'
  };

  const linkStyle = {
    padding: '8px 16px',
    textDecoration: 'none',
    color: '#333',
    borderRadius: '4px',
    border: '1px solid #ddd'
  };

  const buttonStyle = {
    padding: '8px 16px',
    color: '#dc3545',
    background: 'none',
    border: '1px solid #dc3545',
    borderRadius: '4px',
    cursor: 'pointer'
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Header */}
      <header style={headerStyle}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold' }}>
              Student Dashboard 
            </h1>
            
            <nav style={navStyle}>
              <Link to="/" style={linkStyle}>Dashboard</Link>
              <Link to="/add" style={linkStyle}>Add Student</Link>
              <Link to="/about" style={linkStyle}>About</Link>
              <button onClick={handleLogout} style={buttonStyle}>Logout</button>
            </nav>
          </div>
        </div>
      </header>

      <main>
        {children}
      </main>
    </div>
  );
};

export default Layout;