// frontend/src/services/authService.js
import API from '../utils/api';

export const authService = {
  // Register user
  register: async (userData) => {
    try {
      console.log('Sending registration request:', userData);
      
      const response = await API.post('/auth/register', userData);
  console.log('FULL REGISTRATION RESPONSE:', JSON.stringify(response.data, null, 2));
    console.log('Token from backend:', response.data.data?.token);
    console.log('User ID from backend:', response.data.data?._id);

      if (response.data.success) {
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.data));
              // ✅ Verify what was saved
      console.log('Saved token:', localStorage.getItem('token'));
      console.log('Saved user:', localStorage.getItem('user'));
        return response.data;

      } else {
        throw new Error(response.data.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error details:', error);
      
      // More detailed error handling
      if (error.response) {
        // Server responded with error status
        throw new Error(error.response.data.message || `Server error: ${error.response.status}`);
      } else if (error.request) {
        // Request was made but no response received
        throw new Error('No response from server. Check if backend is running.');
      } else {
        // Something else happened
        throw new Error(error.message || 'Registration failed');
      }
    }
  },

  // Login user
  login: async (email, password) => {
    try {
      const response = await API.post('/auth/login', { email, password });
      if (response.data.success) {
        localStorage.setItem('token', response.data.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.data));
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Logout user
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Get current user
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Get auth token
  getToken: () => {
    return localStorage.getItem('token');
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  }
};