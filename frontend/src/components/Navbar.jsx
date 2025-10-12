// frontend/src/components/Navbar.jsx - CORRECTED
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  // ✅ FIXED: Add isAdmin to the destructuring
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setShowDropdown(false);
  };

  const handleProfileClick = () => {
    setShowDropdown(!showDropdown);
  };

  // ✅ REMOVED: Don't define isAdmin here - use the one from AuthContext

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem',
      backgroundColor: '#2c3e50',
      color: 'white',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      {/* Logo/Brand */}
      <div>
        <Link to="/" style={{
          textDecoration: 'none',
          color: '#3498db'
        }}>
          <h2 style={{ 
            margin: 0, 
            fontSize: '1.8rem',
            fontWeight: '700'
          }}>
            🎓 STUDENT HUB
          </h2>
        </Link>
      </div>

      {/* Navigation Links */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center',
        gap: '2rem'
      }}>
        <Link to="/" style={{
          color: 'white',
          textDecoration: 'none',
          padding: '0.5rem 1rem',
          borderRadius: '4px',
          transition: 'background-color 0.3s'
        }}>
          Home
        </Link>
        
        <Link to="/about" style={{
          color: 'white',
          textDecoration: 'none',
          padding: '0.5rem 1rem',
          borderRadius: '4px',
          transition: 'background-color 0.3s'
        }}>
          About
        </Link>
        
        <Link to="/contact" style={{
          color: 'white',
          textDecoration: 'none',
          padding: '0.5rem 1rem',
          borderRadius: '4px',
          transition: 'background-color 0.3s'
        }}>
          Contact
        </Link>

        {/* Admin Dashboard Link - Only show for admin users */}
        {isAuthenticated() && isAdmin() && (
          <Link 
            to="/admin" 
            style={{
              color: 'white',
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              backgroundColor: '#e74c3c',
              transition: 'all 0.3s',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontWeight: '500'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#c0392b';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#e74c3c';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            ⚙️ Admin
          </Link>
        )}

        {/* Authentication Section */}
        {isAuthenticated() ? (
          // User is logged in - show user menu
          <div style={{ position: 'relative' }}>
            <button
              onClick={handleProfileClick}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: 'transparent',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                transition: 'background-color 0.3s'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'rgba(255,255,255,0.1)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
              }}
            >
              <div style={{
                width: '35px',
                height: '35px',
                borderRadius: '50%',
                // ✅ FIXED: Use isAdmin() function call
                backgroundColor: isAdmin() ? '#e74c3c' : '#3498db',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '600',
                fontSize: '0.9rem',
                position: 'relative'
              }}>
                {user?.name?.charAt(0).toUpperCase()}
                {/* Admin badge */}
                {isAdmin() && (
                  <div style={{
                    position: 'absolute',
                    bottom: '-2px',
                    right: '-2px',
                    width: '12px',
                    height: '12px',
                    backgroundColor: '#f39c12',
                    borderRadius: '50%',
                    border: '2px solid #2c3e50'
                  }} />
                )}
              </div>
              <span style={{ fontWeight: '500' }}>
                {user?.name?.split(' ')[0]}
              </span>
              <span>▼</span>
            </button>

            {/* Dropdown Menu */}
            {showDropdown && (
              <div style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
                minWidth: '220px',
                marginTop: '0.5rem',
                zIndex: 1001
              }}>
                <div style={{
                  padding: '1rem',
                  borderBottom: '1px solid #ecf0f1'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ 
                      margin: 0, 
                      fontWeight: '600',
                      color: '#2c3e50'
                    }}>
                      {user?.name}
                    </p>
                    {/* ✅ FIXED: Use isAdmin() function call */}
                    {isAdmin() && (
                      <span style={{
                        backgroundColor: '#e74c3c',
                        color: 'white',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '12px',
                        fontSize: '0.7rem',
                        fontWeight: 'bold'
                      }}>
                        ADMIN
                      </span>
                    )}
                  </div>
                  <p style={{ 
                    margin: '0.25rem 0 0 0',
                    fontSize: '0.9rem',
                    color: '#7f8c8d'
                  }}>
                    {user?.email}
                  </p>
                  <p style={{ 
                    margin: '0.25rem 0 0 0',
                    fontSize: '0.8rem',
                    color: '#3498db',
                    backgroundColor: '#e8f4fd',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '12px',
                    display: 'inline-block'
                  }}>
                    {user?.field} {isAdmin() ? 'Admin' : 'Student'}
                  </p>
                </div>
                
                {/* Admin Dashboard Link in Dropdown */}
                {/* ✅ FIXED: Use isAdmin() function call */}
                {isAdmin() && (
                  <Link 
                    to="/admin" 
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.75rem 1rem',
                      color: '#2c3e50',
                      textDecoration: 'none',
                      transition: 'background-color 0.3s',
                      borderBottom: '1px solid #ecf0f1'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#fff5f5';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                    }}
                  >
                    <span style={{ color: '#e74c3c' }}>⚙️</span>
                    Admin Dashboard
                  </Link>
                )}
                
                <Link 
                  to="/profile" 
                  style={{
                    display: 'block',
                    padding: '0.75rem 1rem',
                    color: '#2c3e50',
                    textDecoration: 'none',
                    transition: 'background-color 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#f8f9fa';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                  }}
                >
                  👤 My Profile
                </Link>
                
                <Link 
                  to="/bookmarks" 
                  style={{
                    display: 'block',
                    padding: '0.75rem 1rem',
                    color: '#2c3e50',
                    textDecoration: 'none',
                    transition: 'background-color 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#f8f9fa';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                  }}
                >
                  📑 My Bookmarks
                </Link>

                <button
                  onClick={handleLogout}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '0.75rem 1rem',
                    backgroundColor: 'transparent',
                    border: 'none',
                    borderTop: '1px solid #ecf0f1',
                    color: '#e74c3c',
                    cursor: 'pointer',
                    transition: 'background-color 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#fdf2f2';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                  }}
                >
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          // User is not logged in - show login/register buttons
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/login" style={{
              color: 'white',
              textDecoration: 'none',
              padding: '0.5rem 1.5rem',
              borderRadius: '20px',
              border: '1px solid rgba(255,255,255,0.3)',
              transition: 'all 0.3s'
            }}>
              Login
            </Link>
            
            <Link to="/register" style={{
              color: 'white',
              textDecoration: 'none',
              padding: '0.5rem 1.5rem',
              borderRadius: '20px',
              backgroundColor: '#3498db',
              border: '1px solid #3498db',
              transition: 'all 0.3s'
            }}>
              Sign Up
            </Link>
          </div>
        )}
      </div>

      {/* Click outside to close dropdown */}
      {showDropdown && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 1000
          }}
          onClick={() => setShowDropdown(false)}
        />
      )}
    </nav>
  );
};

export default Navbar;