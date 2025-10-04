import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { fieldService } from '../services/fieldService';

const Home = () => {
  const navigate = useNavigate();
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Fallback data in case API fails
  const fallbackFields = [
    { name: "IAS", icon: "📚", color: "#3498db", _id: "1" },
    { name: "IT", icon: "💻", color: "#2ecc71", _id: "2" },
    { name: "NEET", icon: "⚕️", color: "#e74c3c", _id: "3" },
    { name: "Banking", icon: "💰", color: "#f39c12", _id: "4" },
    { name: "SSC", icon: "📝", color: "#9b59b6", _id: "5" },
    { name: "GATE", icon: "🎓", color: "#1abc9c", _id: "6" }
  ];

  useEffect(() => {
    fetchFields();
  }, []);

  const fetchFields = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Try to fetch real data from backend
      const fieldsData = await fieldService.getAllFields();
      
      if (fieldsData && fieldsData.length > 0) {
        // Use real data from backend
        setFields(fieldsData.map(field => ({
          name: field.name,
          icon: field.icon || "📚",
          color: field.color || "#3498db",
          _id: field._id,
          description: field.description,
          resourcesCount: field.resourcesCount
        })));
      } else {
        // Use fallback data if no real data available
        setFields(fallbackFields);
      }
      
    } catch (err) {
      console.log('Using fallback data due to error:', err.message);
      setError('Unable to load fields from server. Showing sample fields.');
      
      // Use fallback data on error
      setFields(fallbackFields);
    } finally {
      setLoading(false);
    }
  };

  const handleFieldClick = (fieldName) => {
    navigate(`/field/${fieldName}`);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to search results or filter fields
      const foundField = fields.find(field => 
        field.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      if (foundField) {
        navigate(`/field/${foundField.name}`);
      }
    }
  };

  const filteredFields = fields.filter(field =>
    field.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div>
        <Navbar />
        <div style={{ 
          padding: '6rem 2rem', 
          textAlign: 'center',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>
            Loading Student Hub...
          </h1>
          <div style={{ fontSize: '4rem', marginBottom: '2rem' }}>⏳</div>
          <p style={{ fontSize: '1.2rem' }}>
            Preparing the best learning resources for you
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      
      {/* Error Message */}
      {error && (
        <div style={{
          padding: '1rem 2rem',
          backgroundColor: '#fff3cd',
          color: '#856404',
          textAlign: 'center',
          borderBottom: '1px solid #ffeaa7'
        }}>
          ⚠️ {error}
        </div>
      )}
      
      {/* Enhanced Hero Section */}
      <div style={{ 
        padding: '6rem 2rem', 
        textAlign: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <h1 style={{ 
          fontSize: '3.5rem', 
          marginBottom: '1.5rem',
          fontWeight: '700',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          Welcome to Student Hub
        </h1>
        <p style={{ 
          fontSize: '1.4rem', 
          marginBottom: '3rem',
          maxWidth: '600px',
          lineHeight: '1.6'
        }}>
          A centralized platform for students to access resources and learn more effectively.
        </p>
        
        {/* Search Bar */}
        <form onSubmit={handleSearch} style={{
          display: 'flex',
          width: '100%',
          maxWidth: '500px',
          marginBottom: '2rem'
        }}>
          <input 
            type="text" 
            placeholder="Search for your field..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              flex: 1,
              padding: '1rem 1.5rem',
              fontSize: '1.1rem',
              border: 'none',
              borderRadius: '8px 0 0 8px',
              outline: 'none'
            }}
          />
          <button 
            type="submit"
            style={{
              padding: '1rem 2rem',
              fontSize: '1.1rem',
              backgroundColor: '#f39c12',
              color: 'white',
              border: 'none',
              borderRadius: '0 8px 8px 0',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'background-color 0.3s'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#e67e22';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#f39c12';
            }}
          >
            Search
          </button>
        </form>

        {/* Quick Field Links */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          {fields.slice(0, 4).map((field, index) => (
            <span 
              key={field._id || index}
              onClick={() => handleFieldClick(field.name)}
              style={{
                padding: '0.5rem 1.5rem',
                backgroundColor: 'rgba(255,255,255,0.2)',
                borderRadius: '20px',
                border: '1px solid rgba(255,255,255,0.3)',
                cursor: 'pointer',
                transition: 'all 0.3s',
                fontWeight: '500'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'rgba(255,255,255,0.3)';
                e.target.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'rgba(255,255,255,0.2)';
                e.target.style.transform = 'scale(1)';
              }}
            >
              {field.name}
            </span>
          ))}
        </div>
      </div>

      {/* Enhanced Field Categories Section */}
      <div style={{ 
        padding: '5rem 2rem', 
        textAlign: 'center',
        backgroundColor: '#ffffff' 
      }}>
        <h2 style={{ 
          fontSize: '2.8rem', 
          marginBottom: '1rem', 
          color: '#2c3e50',
          fontWeight: '600'
        }}>
          Explore Fields
        </h2>
        <p style={{
          fontSize: '1.2rem',
          color: '#7f8c8d',
          marginBottom: '3rem',
          maxWidth: '600px',
          marginLeft: 'auto',
          marginRight: 'auto'
        }}>
          Choose your field and access curated resources
        </p>
        
        {/* Search Results Info */}
        {searchQuery && (
          <div style={{
            marginBottom: '2rem',
            padding: '1rem',
            backgroundColor: '#e8f4fd',
            borderRadius: '8px',
            color: '#2c3e50'
          }}>
            Showing results for: <strong>"{searchQuery}"</strong> 
            {filteredFields.length === 0 && ' - No fields found'}
            <button 
              onClick={() => setSearchQuery('')}
              style={{
                marginLeft: '1rem',
                padding: '0.3rem 0.8rem',
                backgroundColor: '#3498db',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.9rem'
              }}
            >
              Clear
            </button>
          </div>
        )}
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {(searchQuery ? filteredFields : fields).map((field, index) => (
            <div 
              key={field._id || index}
              onClick={() => handleFieldClick(field.name)}
              style={{
                padding: '2.5rem 1.5rem',
                backgroundColor: field.color,
                color: 'white',
                borderRadius: '15px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-10px)';
                e.target.style.boxShadow = '0 15px 30px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
              }}
            >
              {/* Resource Count Badge */}
              {field.resourcesCount > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  backgroundColor: 'rgba(255,255,255,0.9)',
                  color: field.color,
                  padding: '0.3rem 0.8rem',
                  borderRadius: '12px',
                  fontSize: '0.8rem',
                  fontWeight: '600'
                }}>
                  {field.resourcesCount} resources
                </div>
              )}
              
              <div style={{ 
                fontSize: '4rem', 
                marginBottom: '1.5rem',
                filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.2))'
              }}>
                {field.icon}
              </div>
              <h3 style={{ 
                margin: 0, 
                fontSize: '1.8rem',
                fontWeight: '600',
                textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
              }}>
                {field.name}
              </h3>
              {field.description && (
                <p style={{ 
                  margin: '0.5rem 0 0 0', 
                  opacity: '0.9',
                  fontSize: '0.9rem',
                  lineHeight: '1.4'
                }}>
                  {field.description}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* No Results Message */}
        {searchQuery && filteredFields.length === 0 && (
          <div style={{
            padding: '3rem',
            textAlign: 'center',
            color: '#7f8c8d'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔍</div>
            <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>
              No fields found for "{searchQuery}"
            </h3>
            <p>Try searching for different fields or browse all categories</p>
            <button 
              onClick={() => setSearchQuery('')}
              style={{
                marginTop: '1rem',
                padding: '0.8rem 1.5rem',
                backgroundColor: '#3498db',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '1rem'
              }}
            >
              Show All Fields
            </button>
          </div>
        )}
      </div>

      {/* Features Section */}
      <div style={{ 
        padding: '5rem 2rem', 
        backgroundColor: '#f8f9fa',
        textAlign: 'center' 
      }}>
        <h2 style={{ 
          fontSize: '2.8rem', 
          marginBottom: '1rem', 
          color: '#2c3e50',
          fontWeight: '600'
        }}>
          Features
        </h2>
        <p style={{
          fontSize: '1.2rem',
          color: '#7f8c8d',
          marginBottom: '3rem',
          maxWidth: '600px',
          marginLeft: 'auto',
          marginRight: 'auto'
        }}>
          Everything you need for effective learning
        </p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          
          {/* Study Materials Feature */}
          <div style={{
            padding: '3rem 2rem',
            backgroundColor: 'white',
            borderRadius: '15px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            textAlign: 'center',
            transition: 'transform 0.3s ease'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '2rem' }}>📚</div>
            <h3 style={{ color: '#2c3e50', marginBottom: '1.5rem', fontSize: '1.8rem' }}>
              Study Materials
            </h3>
            <p style={{ color: '#7f8c8d', lineHeight: '1.7', fontSize: '1.1rem' }}>
              Access a wide range of study materials for different subjects
            </p>
          </div>

          {/* YouTube Videos Feature */}
          <div style={{
            padding: '3rem 2rem',
            backgroundColor: 'white',
            borderRadius: '15px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            textAlign: 'center',
            transition: 'transform 0.3s ease'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '2rem' }}>🎥</div>
            <h3 style={{ color: '#2c3e50', marginBottom: '1.5rem', fontSize: '1.8rem' }}>
              YouTube Videos
            </h3>
            <p style={{ color: '#7f8c8d', lineHeight: '1.7', fontSize: '1.1rem' }}>
              Watch curated YouTube videos to enhance your learning
            </p>
          </div>

          {/* Interactive Forums Feature */}
          <div style={{
            padding: '3rem 2rem',
            backgroundColor: 'white',
            borderRadius: '15px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            textAlign: 'center',
            transition: 'transform 0.3s ease'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '2rem' }}>💬</div>
            <h3 style={{ color: '#2c3e50', marginBottom: '1.5rem', fontSize: '1.8rem' }}>
              Interactive Forums
            </h3>
            <p style={{ color: '#7f8c8d', lineHeight: '1.7', fontSize: '1.1rem' }}>
              Discuss doubts and share knowledge with peers
            </p>
          </div>

        </div>
      </div>

      {/* Footer */}
      <footer style={{
        padding: '3rem 2rem',
        backgroundColor: '#2c3e50',
        color: 'white',
        textAlign: 'center'
      }}>
        <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>
          © 2024 Student Hub. All rights reserved.
        </p>
        <div style={{ marginTop: '1rem' }}>
          <a href="/privacy" style={{ color: '#ecf0f1', margin: '0 1rem', textDecoration: 'none' }}>
            Privacy Policy
          </a>
          <a href="/terms" style={{ color: '#ecf0f1', margin: '0 1rem', textDecoration: 'none' }}>
            Terms of Service
          </a>
          <a href="/contact" style={{ color: '#ecf0f1', margin: '0 1rem', textDecoration: 'none' }}>
            Contact
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Home;