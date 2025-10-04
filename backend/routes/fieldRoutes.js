const express = require('express');
const router = express.Router();

// GET /api/fields
router.get('/', (req, res) => {
  const fields = [
    { _id: '1', name: 'IAS', description: 'UPSC Preparation', icon: '📚', color: '#3498db' },
    { _id: '2', name: 'IT', description: 'Information Technology', icon: '💻', color: '#2ecc71' },
    { _id: '3', name: 'NEET', description: 'Medical Entrance', icon: '⚕️', color: '#e74c3c' },
    { _id: '4', name: 'Banking', description: 'Banking Exams', icon: '💰', color: '#f39c12' },
    { _id: '5', name: 'SSC', description: 'Staff Selection Commission', icon: '📝', color: '#9b59b6' },
    { _id: '6', name: 'GATE', description: 'Graduate Aptitude Test', icon: '🎓', color: '#1abc9c' }
  ];
  
  res.json({
    success: true,
    data: fields
  });
});

// GET /api/fields/:fieldName
router.get('/:fieldName', (req, res) => {
  const fields = {
    IAS: { name: 'IAS', description: 'UPSC Civil Services Examination Preparation' },
    IT: { name: 'IT', description: 'Information Technology & Computer Science Career Path' },
    NEET: { name: 'NEET', description: 'National Eligibility cum Entrance Test Medical Preparation' }
  };
  
  const field = fields[req.params.fieldName.toUpperCase()];
  
  if (field) {
    res.json({
      success: true,
      data: field
    });
  } else {
    res.status(404).json({
      success: false,
      message: 'Field not found'
    });
  }
});

module.exports = router;