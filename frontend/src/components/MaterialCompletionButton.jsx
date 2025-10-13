// frontend/src/components/MaterialCompletionButton.jsx - CREATE THIS
import React, { useState, useEffect } from 'react';
import { progressService } from '../services/progressService';
import { useAuth } from '../context/AuthContext';

const MaterialCompletionButton = ({ fieldName, materialId, materialTitle }) => {
  const [isCompleted, setIsCompleted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    // Check if this material is already completed
    checkCompletionStatus();
  }, [fieldName, materialId]);

  const checkCompletionStatus = async () => {
    if (!user) return;
    
    try {
      const response = await progressService.getFieldProgress(fieldName);
      const progress = response.data;
      
      const completed = progress.completedMaterials?.some(
        item => item.materialId?.toString() === materialId.toString()
      );
      
      setIsCompleted(completed);
    } catch (error) {
      console.error('Error checking completion status:', error);
    }
  };

  const handleMarkCompleted = async () => {
    if (!user) {
      alert('Please login to track your progress');
      return;
    }

    if (isCompleted) {
      alert('This material is already marked as completed!');
      return;
    }

    try {
      setLoading(true);
      await progressService.markMaterialCompleted(
        fieldName,
        materialId,
        1800 // 30 minutes study time
      );
      setIsCompleted(true);
      alert(`✅ "${materialTitle}" marked as completed!`);
      
      // Refresh the page to update progress display
      setTimeout(() => {
        window.location.reload();
      }, 1000);
      
    } catch (error) {
      console.error('Error marking as completed:', error);
      alert('❌ Failed to update progress. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return null; // Don't show button if user is not logged in
  }

  return (
    <button
      onClick={handleMarkCompleted}
      disabled={loading || isCompleted}
      style={{
        padding: '0.4rem 0.8rem',
        backgroundColor: isCompleted ? '#2ecc71' : '#3498db',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: loading ? 'not-allowed' : 'pointer',
        fontSize: '0.8rem',
        fontWeight: '500',
        opacity: loading ? 0.6 : 1,
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        gap: '0.3rem'
      }}
      title={isCompleted ? 'Already completed' : 'Mark as completed'}
    >
      {loading ? (
        '⏳'
      ) : isCompleted ? (
        <>
          ✅
          <span>Done</span>
        </>
      ) : (
        <>
          📝
          <span>Complete</span>
        </>
      )}
    </button>
  );
};

export default MaterialCompletionButton;