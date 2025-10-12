// backend/routes/progressRoutes.js
const express = require('express');
const {
  getUserProgress,
  getFieldProgress,
  markMaterialCompleted,
  updateStudyTime
} = require('../controllers/progressController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// All routes are protected
router.use(protect);

router.get('/', getUserProgress);
router.get('/field/:fieldName', getFieldProgress);
router.post('/complete', markMaterialCompleted);
router.put('/time', updateStudyTime);

module.exports = router;