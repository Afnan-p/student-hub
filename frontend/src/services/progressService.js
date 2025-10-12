// frontend/src/services/progressService.js
import API from '../utils/api';

export const progressService = {
  // Get user progress for all fields
  getUserProgress: async () => {
    const response = await API.get('/progress');
    return response.data;
  },

  // Get progress for specific field
  getFieldProgress: async (fieldName) => {
    const response = await API.get(`/progress/field/${fieldName}`);
    return response.data;
  },

  // Mark material as completed
  markMaterialCompleted: async (fieldName, materialId, timeSpent = 0) => {
    const response = await API.post('/progress/complete', {
      field: fieldName,
      materialId,
      timeSpent
    });
    return response.data;
  },

  // Update time spent
  updateTimeSpent: async (fieldName, additionalTime) => {
    const response = await API.put('/progress/time', {
      field: fieldName,
      additionalTime
    });
    return response.data;
  }
};