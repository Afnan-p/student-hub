// backend/routes/progressRoutes.js - CORRECT VERSION
const express = require('express');
const {
  getUserProgress,
  getFieldProgress,
  markMaterialCompleted,
  updateStudyTime
} = require('../controllers/progressController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// All routes are protected
router.use(authMiddleware.protect);

router.get('/', getUserProgress);
router.get('/field/:fieldName', getFieldProgress);
router.post('/complete', markMaterialCompleted); // ✅ THIS LINE MUST EXIST
router.put('/time', updateStudyTime);

module.exports = router;