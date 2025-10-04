// frontend/src/pages/Bookmarks.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { bookmarkService } from '../services/bookmarkService';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

const Bookmarks = () => {
  const { user } = useAuth();
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) {
      loadBookmarks();
    }
  }, [user]);

  const loadBookmarks = async () => {
    try {
      const result = await bookmarkService.getBookmarks();
      setBookmarks(result.data);
    } catch (error) {
      setMessage('Failed to load bookmarks');
    } finally {
      setLoading(false);
    }
  };

  const removeBookmark = async (bookmarkId) => {
    try {
      await bookmarkService.removeBookmark(bookmarkId);
      setBookmarks(bookmarks.filter(b => b._id !== bookmarkId));
      setMessage('Bookmark removed successfully');
    } catch (error) {
      setMessage('Failed to remove bookmark');
    }
  };

  if (!user) {
    return (
      <div>
        <Navbar />
        <div style={{ padding: '2rem', textAlign: 'center' }}>
          <h2>Please log in to view your bookmarks</h2>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      
      <div style={{
        minHeight: '80vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '2rem'
      }}>
        <div style={{
          maxWidth: '1000px',
          margin: '0 auto',
          backgroundColor: 'white',
          borderRadius: '15px',
          overflow: 'hidden',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
        }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '2rem',
            textAlign: 'center'
          }}>
            <h1 style={{ margin: 0, fontSize: '2.5rem' }}>📑 My Bookmarks</h1>
            <p style={{ margin: '0.5rem 0 0 0', opacity: 0.8 }}>
              Your saved study materials and videos
            </p>
          </div>

          {/* Message */}
          {message && (
            <div style={{
              padding: '1rem',
              margin: '1rem',
              borderRadius: '8px',
              backgroundColor: message.includes('success') ? '#d4edda' : '#f8d7da',
              color: message.includes('success') ? '#155724' : '#721c24',
              textAlign: 'center'
            }}>
              {message}
            </div>
          )}

          {/* Content */}
          <div style={{ padding: '2rem' }}>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <div style={{ fontSize: '3rem' }}>⏳</div>
                <p>Loading your bookmarks...</p>
              </div>
            ) : bookmarks.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📚</div>
                <h3 style={{ color: '#7f8c8d' }}>No bookmarks yet</h3>
                <p style={{ color: '#95a5a6' }}>
                  Start bookmarking study materials and videos to see them here!
                </p>
                <Link to="/" style={{
                  display: 'inline-block',
                  marginTop: '1rem',
                  padding: '0.8rem 2rem',
                  backgroundColor: '#3498db',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontWeight: '600'
                }}>
                  Browse Fields
                </Link>
              </div>
            ) : (
              <div>
                <h2 style={{ color: '#2c3e50', marginBottom: '1.5rem' }}>
                  Your Bookmarks ({bookmarks.length})
                </h2>
                
                {/* Group by type */}
                <div style={{ marginBottom: '2rem' }}>
                  <h3 style={{ color: '#3498db', marginBottom: '1rem' }}>
                    📄 Study Materials ({bookmarks.filter(b => b.type === 'material').length})
                  </h3>
                  <div style={{ display: 'grid', gap: '1rem' }}>
                    {bookmarks.filter(b => b.type === 'material').map(bookmark => (
                      <BookmarkCard 
                        key={bookmark._id} 
                        bookmark={bookmark} 
                        onRemove={removeBookmark}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <h3 style={{ color: '#e74c3c', marginBottom: '1rem' }}>
                    🎥 Videos ({bookmarks.filter(b => b.type === 'video').length})
                  </h3>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '1.5rem'
                  }}>
                    {bookmarks.filter(b => b.type === 'video').map(bookmark => (
                      <BookmarkCard 
                        key={bookmark._id} 
                        bookmark={bookmark} 
                        onRemove={removeBookmark}
                        isVideo={true}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Bookmark Card Component
const BookmarkCard = ({ bookmark, onRemove, isVideo = false }) => {
  return (
    <div style={{
      padding: '1.5rem',
      backgroundColor: '#f8f9fa',
      borderRadius: '10px',
      borderLeft: `5px solid ${isVideo ? '#e74c3c' : '#3498db'}`,
      position: 'relative'
    }}>
      <button
        onClick={() => onRemove(bookmark._id)}
        style={{
          position: 'absolute',
          top: '1rem',
          right: '1rem',
          backgroundColor: '#e74c3c',
          color: 'white',
          border: 'none',
          padding: '0.5rem',
          borderRadius: '5px',
          cursor: 'pointer',
          fontSize: '0.9rem'
        }}
        title="Remove bookmark"
      >
        ❌
      </button>

      <h3 style={{ 
        margin: 0, 
        color: '#2c3e50',
        fontSize: '1.2rem',
        paddingRight: '3rem'
      }}>
        {isVideo ? '🎥' : '📄'} {bookmark.title}
      </h3>
      
      {bookmark.description && (
        <p style={{ margin: '0.5rem 0 0 0', color: '#7f8c8d' }}>
          {bookmark.description}
        </p>
      )}
      
      <div style={{ 
        marginTop: '1rem',
        display: 'flex',
        gap: '1rem',
        fontSize: '0.9rem',
        color: '#95a5a6'
      }}>
        <span>Type: {bookmark.type}</span>
        {bookmark.field && <span>Field: {bookmark.field}</span>}
        <span>Saved: {new Date(bookmark.createdAt).toLocaleDateString()}</span>
      </div>

      {isVideo && (
        <button style={{
          marginTop: '1rem',
          padding: '0.5rem 1rem',
          backgroundColor: '#e74c3c',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          fontSize: '0.9rem'
        }}>
          Watch Video
        </button>
      )}
    </div>
  );
};

export default Bookmarks;