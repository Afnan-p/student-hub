
// // backend/routes/authRoutes.js - COMPLETE CORRECTED VERSION
// const express = require('express');
// const { register, login, getMe } = require('../controllers/authController');
// const { protect } = require('../middleware/authMiddleware');

// const router = express.Router();

// // ✅ REAL CONTROLLER FUNCTIONS
// router.post('/register', register);
// router.post('/login', login);
// router.get('/me', protect, getMe);

// module.exports = router;


// backend/routes/authRoutes.js - UPDATED WITH PROFILE ROUTES
const express = require('express');
const { 
  register, 
  login, 
  getMe, 
  updateProfile, 
  changePassword 
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// ✅ REAL CONTROLLER FUNCTIONS
router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);        // ✅ ADD Profile Update
router.put('/password', protect, changePassword);      // ✅ ADD Password Change

module.exports = router;