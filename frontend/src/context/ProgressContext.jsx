// frontend/src/context/ProgressContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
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
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadUserProgress();
    }
  }, [user]);

  const loadUserProgress = async () => {
    try {
      setLoading(true);
      const response = await progressService.getUserProgress();
      setProgress(response.data);
    } catch (error) {
      console.error('Error loading progress:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateProgress = async (progressData) => {
    try {
      const response = await progressService.markMaterialCompleted(
        progressData.field,
        progressData.materialId,
        progressData.timeSpent
      );
      
      // Update local state
      setProgress(prev => ({
        ...prev,
        [progressData.field]: response.data
      }));
      
      return response.data;
    } catch (error) {
      console.error('Error updating progress:', error);
      throw error;
    }
  };

  const updateStudyTime = async (field, additionalTime) => {
    try {
      const response = await progressService.updateTimeSpent(field, additionalTime);
      
      // Update local state
      setProgress(prev => ({
        ...prev,
        [field]: response.data
      }));
      
      return response.data;
    } catch (error) {
      console.error('Error updating study time:', error);
      throw error;
    }
  };

  const getFieldProgress = (fieldName) => {
    return progress[fieldName] || {
      field: fieldName,
      completedMaterials: [],
      totalTimeSpent: 0,
      skillLevel: 'beginner',
      progressPercentage: 0,
      totalMaterials: 0,
      achievements: []
    };
  };

  const getOverallProgress = () => {
    const fields = Object.values(progress);
    if (fields.length === 0) return 0;
    
    const totalPercentage = fields.reduce((sum, field) => sum + (field.progressPercentage || 0), 0);
    return Math.round(totalPercentage / fields.length);
  };

  const value = {
    progress,
    loading,
    updateProgress,
    updateStudyTime,
    getFieldProgress,
    getOverallProgress,
    refreshProgress: loadUserProgress
  };

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
};