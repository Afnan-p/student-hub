// backend/routes/adminRoutes.js - FIXED VERSION
const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');

// Admin middleware - Check if user is admin
const requireAdmin = (req, res, next) => {
  console.log('🔐 Starting admin middleware check...');
  
  // First call the auth middleware
  authMiddleware.protect(req, res, (err) => {
    if (err) {
      console.log('❌ Auth failed:', err.message);
      return res.status(401).json({
        success: false,
        message: 'Authentication failed'
      });
    }
    
    try {
      console.log('✅ Auth passed, checking admin role for:', req.user?.email);
      
      // Check if user is admin
      if (req.user && req.user.role === 'admin') {
        console.log('✅ User is admin, granting access');
        next();
      } else {
        console.log('❌ User is not admin. Role:', req.user?.role);
        return res.status(403).json({ 
          success: false,
          message: 'Admin access required' 
        });
      }
    } catch (error) {
      console.error('❌ Error in admin role check:', error);
      return res.status(500).json({
        success: false,
        message: 'Server error in admin check'
      });
    }
  });
};

// Test admin route
router.get('/test', requireAdmin, (req, res) => {
  console.log('✅ Admin test route accessed successfully');
  res.json({ 
    success: true,
    message: '✅ Admin route is working!',
    user: {
      id: req.user.id,
      email: req.user.email,
      role: req.user.role,
      name: req.user.name
    }
  });
});

// Dashboard statistics
router.get('/dashboard-stats', requireAdmin, adminController.getDashboardStats);

// User management
router.get('/users', requireAdmin, adminController.getAllUsers);
router.get('/users/:id', requireAdmin, adminController.getUserById);
router.put('/users/:id', requireAdmin, adminController.updateUser);
router.delete('/users/:id', requireAdmin, adminController.deleteUser);

// Content management
router.get('/materials', requireAdmin, adminController.getAllMaterials);
router.post('/materials', requireAdmin, adminController.createMaterial);
router.put('/materials/:id', requireAdmin, adminController.updateMaterial);
router.delete('/materials/:id', requireAdmin, adminController.deleteMaterial);

// Video management
router.get('/videos', requireAdmin, adminController.getAllVideos);
router.post('/videos', requireAdmin, adminController.createVideo);
router.put('/videos/:id', requireAdmin, adminController.updateVideo);
router.delete('/videos/:id', requireAdmin, adminController.deleteVideo);

// ✅ FIXED: Progress Analytics Route
router.get('/progress-analytics', requireAdmin, adminController.getProgressAnalytics);

module.exports = router;