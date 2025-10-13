// frontend/src/components/MaterialCard.jsx - CREATE THIS NEW FILE
import React, { useState } from 'react';
import { progressService } from '../services/progressService';

const MaterialCard = ({ material, field }) => {
  const [isCompleted, setIsCompleted] = useState(false);

  const handleMarkCompleted = async () => {
    try {
      await progressService.markMaterialCompleted(
        field,
        material._id || material.id,
        material.duration * 60 || 1800
      );
      setIsCompleted(true);
      alert('✅ Material marked as completed! Progress updated.');
    } catch (error) {
      console.error('Error marking completed:', error);
      alert('❌ Failed to update progress');
    }
  };

  return (
    <div style={{
      border: isCompleted ? '2px solid #10b981' : '1px solid #e5e7eb',
      borderRadius: '12px',
      padding: '1.5rem',
      backgroundColor: isCompleted ? '#f0fdf4' : 'white',
      marginBottom: '1rem',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ 
        margin: '0 0 0.5rem 0', 
        color: '#1f2937',
        fontSize: '1.25rem'
      }}>
        {material.title}
      </h3>
      
      <p style={{ 
        color: '#6b7280', 
        marginBottom: '1rem',
        lineHeight: '1.5'
      }}>
        {material.description}
      </p>
      
      <div style={{ 
        display: 'flex', 
        gap: '0.75rem', 
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
        {/* View Button */}
        <button style={{
          padding: '0.6rem 1.2rem',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontWeight: '500'
        }}>
          👁️ View Material
        </button>
        
        {/* Progress Button */}
        {!isCompleted ? (
          <button 
            onClick={handleMarkCompleted}
            style={{
              padding: '0.6rem 1.2rem',
              backgroundColor: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            ✅ Mark as Completed
          </button>
        ) : (
          <span style={{ 
            color: '#10b981', 
            fontWeight: 'bold',
            fontSize: '1rem'
          }}>
            🎉 Completed!
          </span>
        )}
      </div>
      
      {/* Material Info */}
      <div style={{
        marginTop: '1rem',
        paddingTop: '1rem',
        borderTop: '1px solid #f3f4f6',
        display: 'flex',
        gap: '1rem',
        fontSize: '0.875rem',
        color: '#6b7280'
      }}>
        <span>⏱️ {material.duration || 30} min</span>
        <span>📚 {material.type || 'pdf'}</span>
        <span>🎯 {material.difficulty || 'medium'}</span>
      </div>
    </div>
  );
};

export default MaterialCard;