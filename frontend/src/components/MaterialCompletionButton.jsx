// frontend/src/components/MaterialCompletionButton.jsx
import React, { useState } from 'react';
import { useProgressTracking } from '../hooks/useProgressTracking';

const MaterialCompletionButton = ({ fieldName, materialId, materialTitle }) => {
  const { isCompleted, markAsCompleted, timeSpent } = useProgressTracking(fieldName, materialId);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleComplete = () => {
    if (!isCompleted) {
      setShowConfirmation(true);
    }
  };

  const confirmComplete = () => {
    markAsCompleted();
    setShowConfirmation(false);
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    return `${minutes} min`;
  };

  if (isCompleted) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.75rem 1rem',
        backgroundColor: '#d4edda',
        color: '#155724',
        borderRadius: '8px',
        border: '1px solid #c3e6cb'
      }}>
        <span style={{ fontSize: '1.2rem' }}>✅</span>
        <span style={{ fontWeight: '500' }}>Completed</span>
        {timeSpent > 0 && (
          <span style={{ fontSize: '0.8rem', opacity: 0.8 }}>
            ({formatTime(timeSpent)})
          </span>
        )}
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={handleComplete}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.75rem 1.5rem',
          backgroundColor: '#3498db',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontWeight: '500',
          transition: 'all 0.3s'
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#2980b9';
          e.target.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = '#3498db';
          e.target.style.transform = 'translateY(0)';
        }}
      >
        <span style={{ fontSize: '1.2rem' }}>📚</span>
        Mark as Completed
      </button>

      {showConfirmation && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '12px',
            maxWidth: '400px',
            width: '90%',
            textAlign: 'center'
          }}>
            <h3 style={{ margin: '0 0 1rem 0', color: '#2c3e50' }}>
              Mark as Completed?
            </h3>
            <p style={{ color: '#7f8c8d', marginBottom: '1.5rem' }}>
              Are you sure you want to mark "<strong>{materialTitle}</strong>" as completed?
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button
                onClick={() => setShowConfirmation(false)}
                style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: '#95a5a6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                onClick={confirmComplete}
                style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: '#2ecc71',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                Yes, Mark Complete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MaterialCompletionButton;