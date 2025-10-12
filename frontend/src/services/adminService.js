// frontend/src/services/adminService.js - FIXED IMPORT
import api from '../utils/api'; // ✅ Change this line

const adminService = {
  // Dashboard stats
  getDashboardStats: () => api.get('/admin/dashboard-stats'),
  
  // User management
  getAllUsers: (page = 1, limit = 10) => 
    api.get(`/admin/users?page=${page}&limit=${limit}`),
  
  getUserById: (userId) => 
    api.get(`/admin/users/${userId}`),
  
  updateUser: (userId, userData) => 
    api.put(`/admin/users/${userId}`, userData),
  
  deleteUser: (userId) => 
    api.delete(`/admin/users/${userId}`),
  
  // Content management
  getAllMaterials: (page = 1, limit = 10) => 
    api.get(`/admin/materials?page=${page}&limit=${limit}`),
  
  createMaterial: (materialData) => 
    api.post('/admin/materials', materialData),
  
  updateMaterial: (materialId, materialData) => 
    api.put(`/admin/materials/${materialId}`, materialData),
  
  deleteMaterial: (materialId) => 
    api.delete(`/admin/materials/${materialId}`),
  
  // Video management
  getAllVideos: () => 
    api.get('/admin/videos'),
  
  createVideo: (videoData) => 
    api.post('/admin/videos', videoData),
  
  updateVideo: (videoId, videoData) => 
    api.put(`/admin/videos/${videoId}`, videoData),
  
  deleteVideo: (videoId) => 
    api.delete(`/admin/videos/${videoId}`)
};

export default adminService;