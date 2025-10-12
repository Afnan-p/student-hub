// frontend/src/hooks/useProgressTracking.js
import { useState, useEffect } from 'react';
import { useProgress } from '../context/ProgressContext';

export const useProgressTracking = (fieldName, materialId) => {
  const [isCompleted, setIsCompleted] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const { progress, markMaterialCompleted, updateStudyTime } = useProgress();

  useEffect(() => {
    // Check if material is already completed
    const fieldProgress = progress[fieldName];
    if (fieldProgress) {
      const completed = fieldProgress.completedMaterials.some(
        item => item.materialId?._id === materialId
      );
      setIsCompleted(completed);
    }
  }, [progress, fieldName, materialId]);

  // Auto-save time every 30 seconds
  useEffect(() => {
    if (!isCompleted && timeSpent > 0) {
      const interval = setInterval(() => {
        updateStudyTime(fieldName, 30); // Add 30 seconds
      }, 30000);

      return () => clearInterval(interval);
    }
  }, [isCompleted, timeSpent, fieldName, updateStudyTime]);

  const markAsCompleted = async (completionTime = timeSpent) => {
    try {
      await markMaterialCompleted(fieldName, materialId, completionTime);
      setIsCompleted(true);
    } catch (error) {
      console.error('Error marking material as completed:', error);
    }
  };

  const addStudyTime = (seconds) => {
    setTimeSpent(prev => prev + seconds);
    updateStudyTime(fieldName, seconds);
  };

  return {
    isCompleted,
    timeSpent,
    markAsCompleted,
    addStudyTime
  };
};