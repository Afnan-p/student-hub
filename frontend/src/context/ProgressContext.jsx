// frontend/src/context/ProgressContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { progressService } from '../services/progressService';
import { useAuth } from './AuthContext';

const ProgressContext = createContext();

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};

export const ProgressProvider = ({ children }) => {
  const [progress, setProgress] = useState({});
  const [loading, setLoading] = useState(true);
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated() && user) {
      loadProgress();
    }
  }, [user]);

  const loadProgress = async () => {
    try {
      setLoading(true);
      const progressData = await progressService.getUserProgress();
      setProgress(progressData.data || {});
    } catch (error) {
      console.error('Error loading progress:', error);
    } finally {
      setLoading(false);
    }
  };

  const markMaterialCompleted = async (fieldName, materialId, timeSpent = 0) => {
    try {
      await progressService.markMaterialCompleted(fieldName, materialId, timeSpent);
      await loadProgress(); // Reload progress data
    } catch (error) {
      console.error('Error marking material completed:', error);
      throw error;
    }
  };

  const updateStudyTime = async (fieldName, additionalTime) => {
    try {
      await progressService.updateTimeSpent(fieldName, additionalTime);
      await loadProgress();
    } catch (error) {
      console.error('Error updating study time:', error);
    }
  };

  const getFieldProgress = (fieldName) => {
    return progress[fieldName] || {
      completedMaterials: [],
      totalTimeSpent: 0,
      skillLevel: 'beginner',
      progressPercentage: 0
    };
  };

  const calculateOverallProgress = () => {
    const fields = Object.values(progress);
    if (fields.length === 0) return 0;

    const totalProgress = fields.reduce((sum, field) => {
      return sum + (field.progressPercentage || 0);
    }, 0);

    return Math.round(totalProgress / fields.length);
  };

  const value = {
    progress,
    loading,
    markMaterialCompleted,
    updateStudyTime,
    getFieldProgress,
    calculateOverallProgress,
    refreshProgress: loadProgress
  };

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
};