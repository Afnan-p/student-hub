const express = require('express');
const router = express.Router();

// GET /api/materials/field/:fieldName
router.get('/field/:fieldName', (req, res) => {
  const fieldMaterials = {
    IAS: [
      'IAS Syllabus & Exam Pattern',
      'Essential Booklist for UPSC',
      'Previous Year Question Papers'
    ],
    IT: [
      'Programming Fundamentals Guide',
      'Web Development Complete Roadmap',
      'Data Structures & Algorithms Practice'
    ],
    NEET: [
      'NEET Syllabus & Weightage',
      'NCERT Important Chapters',
      'Previous Year Papers'
    ]
  };
  
  const materials = fieldMaterials[req.params.fieldName.toUpperCase()] || [
    'Study materials coming soon...'
  ];
  
  res.json({
    success: true,
    data: materials
  });
});

module.exports = router;