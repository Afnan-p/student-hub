
// frontend/src/services/bookmarkService.js
import API from '../utils/api';

export const bookmarkService = {
  // Get user's bookmarks
  getBookmarks: async () => {
    try {
      const response = await API.get('/bookmarks');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Add bookmark
  addBookmark: async (bookmarkData) => {
    try {
      const response = await API.post('/bookmarks', bookmarkData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Remove bookmark
  removeBookmark: async (bookmarkId) => {
    try {
      const response = await API.delete(`/bookmarks/${bookmarkId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};