import API from '../utils/api';

// Fallback data
const fallbackFields = [
  { id: 1, name: 'Computer Science', value: 'computer-science' },
  { id: 2, name: 'Engineering', value: 'engineering' },
  { id: 3, name: 'Medicine', value: 'medicine' },
  { id: 4, name: 'Business', value: 'business' },
  { id: 5, name: 'Mathematics', value: 'mathematics' }
];


export const fieldService = {
  // Get all fields
  getAllFields: async () => {
    try {
      const response = await API.get('/fields');
      return response.data;
    } catch (error) {
      console.error('Error fetching fields:', error);
      throw error;
    }
  },

  // Get single field by name
  getFieldByName: async (fieldName) => {
    try {
      const response = await API.get(`/fields/${fieldName}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching field:', error);
      throw error;
    }
  },

  // Get materials for a field
  getFieldMaterials: async (fieldName) => {
    try {
      const response = await API.get(`/materials/field/${fieldName}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching materials:', error);
      throw error;
    }
  },

  // Get videos for a field
  getFieldVideos: async (fieldName) => {
    try {
      const response = await API.get(`/videos/field/${fieldName}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching videos:', error);
      throw error;
    }
  }
};