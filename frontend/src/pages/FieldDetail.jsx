import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { fieldService } from '../services/fieldService';
import { bookmarkService } from '../services/bookmarkService';
import { useAuth } from '../context/AuthContext';
import ProgressDisplay from '../components/ProgressDisplay'; // ✅ ADDED
import MaterialCompletionButton from '../components/MaterialCompletionButton'; // ✅ ADDED

const FieldDetail = () => {
  const { fieldName } = useParams();
  const [field, setField] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const [bookmarks, setBookmarks] = useState([]);

  // Fallback data in case API fails
  const fallbackData = {
    IAS: {
      description: "UPSC Civil Services Examination Preparation",
      materials: [
        { id: 1, title: "IAS Syllabus & Exam Pattern", description: "Complete syllabus and exam pattern guide" },
        { id: 2, title: "Essential Booklist for UPSC", description: "Recommended books for all subjects" },
        { id: 3, title: "Previous Year Question Papers", description: "PYQs from 2010-2024" },
        { id: 4, title: "Current Affairs Materials 2024", description: "Daily current affairs compilation" },
        { id: 5, title: "Answer Writing Practice Sheets", description: "Practice sheets for mains answer writing" }
      ],
      videos: [
        { id: 1, title: "How to prepare for IAS in 1 year", views: "245K", duration: "15:30" },
        { id: 2, title: "UPSC Strategy for Beginners 2024", views: "189K", duration: "22:15" },
        { id: 3, title: "Current Affairs Analysis - September", views: "156K", duration: "18:45" },
        { id: 4, title: "IAS Mock Interview Guidance", views: "98K", duration: "25:10" }
      ]
    },
    IT: {
      description: "Information Technology & Computer Science Career Path",
      materials: [
        { id: 1, title: "Programming Fundamentals Guide", description: "Basic programming concepts and examples" },
        { id: 2, title: "Web Development Complete Roadmap", description: "Full stack development learning path" },
        { id: 3, title: "Data Structures & Algorithms Practice", description: "DSA problems with solutions" },
        { id: 4, title: "Project Ideas & Documentation", description: "Project ideas with complete documentation" },
        { id: 5, title: "Interview Preparation Kit", description: "Coding interview preparation materials" }
      ],
      videos: [
        { id: 1, title: "Full Stack Development Tutorial", views: "342K", duration: "45:20" },
        { id: 2, title: "DSA Complete Course for Beginners", views: "287K", duration: "32:15" },
        { id: 3, title: "Latest Technology Trends 2024", views: "134K", duration: "28:30" },
        { id: 4, title: "Career Guidance in IT Field", views: "176K", duration: "21:45" }
      ]
    },
    NEET: {
      description: "National Eligibility cum Entrance Test Medical Preparation",
      materials: [
        { id: 1, title: "NEET Syllabus & Weightage", description: "Complete syllabus and chapter weightage" },
        { id: 2, title: "NCERT Important Chapters", description: "Important NCERT chapters for NEET" },
        { id: 3, title: "Previous Year Papers (2015-2024)", description: "Previous year question papers" },
        { id: 4, title: "Biology Diagrams & Notes", description: "Important biology diagrams and notes" },
        { id: 5, title: "Chemistry Formulas Sheet", description: "Important chemistry formulas compilation" }
      ],
      videos: [
        { id: 1, title: "NEET 2024 Preparation Strategy", views: "312K", duration: "27:30" },
        { id: 2, title: "Biology Important Topics", views: "267K", duration: "35:15" },
        { id: 3, title: "Chemistry Organic Revision", views: "198K", duration: "29:45" },
        { id: 4, title: "Physics Numericals Solved", views: "154K", duration: "31:20" }
      ]
    }
  };

  useEffect(() => {
    fetchFieldData();
    if (user) {
      loadBookmarks();
    }
  }, [fieldName, user]);

  // Load user's bookmarks
  const loadBookmarks = async () => {
    try {
      const result = await bookmarkService.getBookmarks();
      setBookmarks(result.data);
    } catch (error) {
      console.error('Error loading bookmarks:', error);
    }
  };

  // Check if item is bookmarked
  const isBookmarked = (itemId) => {
    return bookmarks.some(bookmark => bookmark.itemId === itemId.toString());
  };

  // Add to bookmarks
  const addToBookmarks = async (item, type) => {
    if (!user) {
      alert('Please login to bookmark items');
      return;
    }

    try {
      await bookmarkService.addBookmark({
        title: item.title,
        description: item.description,
        url: item.url || '#',
        type: type,
        field: fieldName,
        itemId: item.id.toString()
      });
      
      // Reload bookmarks to update UI
      await loadBookmarks();
    } catch (error) {
      console.error('Error adding bookmark:', error);
      if (error.message !== 'Already bookmarked') {
        alert('Failed to add bookmark');
      }
    }
  };

  // Remove from bookmarks
  const removeFromBookmarks = async (itemId) => {
    try {
      const bookmark = bookmarks.find(b => b.itemId === itemId.toString());
      if (bookmark) {
        await bookmarkService.removeBookmark(bookmark._id);
        await loadBookmarks();
      }
    } catch (error) {
      console.error('Error removing bookmark:', error);
      alert('Failed to remove bookmark');
    }
  };

  const fetchFieldData = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Try to fetch real data from backend
      const [fieldData, materialsData, videosData] = await Promise.all([
        fieldService.getFieldByName(fieldName),
        fieldService.getFieldMaterials(fieldName),
        fieldService.getFieldVideos(fieldName)
      ]);

      // If we get real data from backend, use it
      if (fieldData || materialsData || videosData) {
        const processedMaterials = Array.isArray(materialsData) 
          ? materialsData 
          : (materialsData?.data || fallbackData[fieldName]?.materials || [{ id: 1, title: "Study materials being curated...", description: "Materials will be available soon" }]);
        
        const processedVideos = Array.isArray(videosData) 
          ? videosData 
          : (videosData?.data || fallbackData[fieldName]?.videos || [{ id: 1, title: "Video lectures coming soon", views: "0", duration: "00:00" }]);

        setField({
          description: fieldData?.description || fieldData?.data?.description || fallbackData[fieldName]?.description || "Comprehensive learning resources",
          materials: processedMaterials,
          videos: processedVideos
        });
      } else {
        // Use fallback data if no real data available
        setField(fallbackData[fieldName] || {
          description: "Comprehensive resources and study materials coming soon...",
          materials: [{ id: 1, title: "Study materials being curated...", description: "Materials will be available soon" }],
          videos: [{ id: 1, title: "Video lectures coming soon", views: "0", duration: "00:00" }]
        });
      }
      
    } catch (err) {
      console.log('Using fallback data due to error:', err.message);
      setError('Unable to load data from server. Showing sample data.');
      
      // Use fallback data on error
      setField(fallbackData[fieldName] || {
        description: "Comprehensive resources and study materials coming soon...",
        materials: [{ id: 1, title: "Study materials being curated...", description: "Materials will be available soon" }],
        videos: [{ id: 1, title: "Video lectures coming soon", views: "0", duration: "00:00" }]
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div style={{ 
          padding: '4rem 2rem', 
          textAlign: 'center',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          minHeight: '50vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
            Loading {fieldName} Resources...
          </h1>
          <div style={{ fontSize: '3rem' }}>⏳</div>
          <p style={{ fontSize: '1.2rem', marginTop: '1rem' }}>
            Fetching the best study materials and videos for you...
          </p>
        </div>
      </div>
    );
  }

  // Safe array access with fallback
  const materialsArray = Array.isArray(field?.materials) ? field.materials : [];
  const videosArray = Array.isArray(field?.videos) ? field.videos : [];

  return (
    <div>
      <Navbar />
      
      {/* Error Message */}
      {error && (
        <div style={{
          padding: '1rem 2rem',
          backgroundColor: '#f8d7da',
          color: '#721c24',
          textAlign: 'center',
          borderBottom: '1px solid #f5c6cb'
        }}>
          ⚠️ {error}
        </div>
      )}
      
      {/* Field Header */}
      <div style={{
        padding: '4rem 2rem',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        textAlign: 'center'
      }}>
        <h1 style={{ 
          fontSize: '3.5rem', 
          marginBottom: '1rem',
          fontWeight: '700',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          {fieldName}
        </h1>
        <p style={{ 
          fontSize: '1.4rem', 
          maxWidth: '800px', 
          margin: '0 auto',
          lineHeight: '1.6'
        }}>
          {field?.description}
        </p>
      </div>

      {/* Main Content */}
      <div style={{ 
        padding: '3rem 2rem', 
        maxWidth: '1200px', 
        margin: '0 auto',
        backgroundColor: '#f8f9fa',
        minHeight: '70vh'
      }}>
        
        {/* ✅ ADDED: Progress Tracking Display */}
        {user && <ProgressDisplay fieldName={fieldName} />}

        {/* Study Materials Section with Bookmarks & Progress Tracking */}
        <section style={{ 
          marginBottom: '4rem',
          backgroundColor: 'white',
          padding: '2.5rem',
          borderRadius: '15px',
          boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ 
            color: '#2c3e50', 
            marginBottom: '2rem', 
            fontSize: '2.2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <span>📚</span> Study Materials ({materialsArray.length})
          </h2>
          <div style={{
            display: 'grid',
            gap: '1rem'
          }}>
            {materialsArray.length > 0 ? (
              materialsArray.map((material, index) => {
                const isSaved = isBookmarked(material.id);
                return (
                  <div key={index} style={{
                    padding: '1.5rem',
                    backgroundColor: '#f8f9fa',
                    borderRadius: '10px',
                    borderLeft: '5px solid #3498db',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#e3f2fd';
                    e.target.style.transform = 'translateX(5px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = '#f8f9fa';
                    e.target.style.transform = 'translateX(0)';
                  }}
                  >
                    {/* Bookmark Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isSaved) {
                          removeFromBookmarks(material.id);
                        } else {
                          addToBookmarks(material, 'material');
                        }
                      }}
                      style={{
                        position: 'absolute',
                        top: '1rem',
                        right: user ? '4rem' : '1rem', // Adjust position if progress button is shown
                        backgroundColor: 'transparent',
                        border: 'none',
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        color: isSaved ? '#e74c3c' : '#95a5a6',
                        transition: 'color 0.3s'
                      }}
                      title={isSaved ? 'Remove from bookmarks' : 'Add to bookmarks'}
                    >
                      {isSaved ? '❤️' : '🤍'}
                    </button>

                    {/* ✅ ADDED: Progress Completion Button */}
                    {user && (
                      <div style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem'
                      }}>
                        <MaterialCompletionButton 
                          fieldName={fieldName}
                          materialId={material.id.toString()}
                          materialTitle={material.title}
                        />
                      </div>
                    )}

                    <h3 style={{ 
                      margin: 0, 
                      color: '#2c3e50',
                      fontSize: '1.2rem',
                      paddingRight: user ? '8rem' : '3rem' // Adjust padding based on buttons
                    }}>
                      {material.title}
                    </h3>
                    {material.description && (
                      <p style={{ margin: '0.5rem 0 0 0', color: '#7f8c8d' }}>
                        {material.description}
                      </p>
                    )}
                  </div>
                );
              })
            ) : (
              <div style={{
                padding: '2rem',
                textAlign: 'center',
                color: '#7f8c8d',
                backgroundColor: '#f8f9fa',
                borderRadius: '10px'
              }}>
                No study materials available yet.
              </div>
            )}
          </div>
        </section>

        {/* YouTube Videos Section with Bookmarks */}
        <section style={{
          backgroundColor: 'white',
          padding: '2.5rem',
          borderRadius: '15px',
          boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ 
            color: '#2c3e50', 
            marginBottom: '2rem', 
            fontSize: '2.2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <span>🎥</span> YouTube Lectures ({videosArray.length})
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {videosArray.length > 0 ? (
              videosArray.map((video, index) => {
                const isSaved = isBookmarked(video.id);
                return (
                  <div key={index} style={{
                    padding: '1.5rem',
                    backgroundColor: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                    textAlign: 'center',
                    border: '1px solid #e0e0e0',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-5px)';
                    e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
                  }}
                  >
                    {/* Bookmark Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isSaved) {
                          removeFromBookmarks(video.id);
                        } else {
                          addToBookmarks(video, 'video');
                        }
                      }}
                      style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        backgroundColor: 'transparent',
                        border: 'none',
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        color: isSaved ? '#e74c3c' : '#95a5a6',
                        transition: 'color 0.3s',
                        zIndex: 10
                      }}
                      title={isSaved ? 'Remove from bookmarks' : 'Add to bookmarks'}
                    >
                      {isSaved ? '❤️' : '🤍'}
                    </button>

                    <div style={{
                      width: '100%',
                      height: '160px',
                      backgroundColor: '#e0e0e0',
                      borderRadius: '8px',
                      marginBottom: '1rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '3rem',
                      background: 'linear-gradient(45deg, #ff6b6b, #feca57)',
                      position: 'relative'
                    }}>
                      ▶️
                    </div>
                    <h3 style={{ 
                      margin: '0 0 1rem 0', 
                      color: '#2c3e50',
                      fontSize: '1.3rem',
                      lineHeight: '1.4',
                      padding: '0 1rem'
                    }}>
                      {video.title}
                    </h3>
                    <p style={{ 
                      color: '#7f8c8d', 
                      margin: '0.5rem 0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem'
                    }}>
                      <span>👁️ {video.views} views</span>
                      <span>•</span>
                      <span>⏱️ {video.duration}</span>
                    </p>
                    <button style={{
                      marginTop: '1rem',
                      padding: '0.8rem 2rem',
                      backgroundColor: '#e74c3c',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '1rem',
                      fontWeight: '600',
                      transition: 'background-color 0.3s'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#c0392b';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#e74c3c';
                    }}
                    >
                      Watch Video
                    </button>
                  </div>
                );
              })
            ) : (
              <div style={{
                padding: '2rem',
                textAlign: 'center',
                color: '#7f8c8d',
                backgroundColor: '#f8f9fa',
                borderRadius: '10px',
                gridColumn: '1 / -1'
              }}>
                No videos available yet.
              </div>
            )}
          </div>
        </section>

        {/* Back Button */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link to="/" style={{
            padding: '1rem 2rem',
            backgroundColor: '#3498db',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            fontSize: '1.1rem',
            fontWeight: '600',
            display: 'inline-block',
            transition: 'background-color 0.3s'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#2980b9';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#3498db';
          }}
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FieldDetail;