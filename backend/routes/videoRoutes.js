const express = require('express');
const router = express.Router();

// GET /api/videos/field/:fieldName
router.get('/field/:fieldName', (req, res) => {
  const fieldVideos = {
    IAS: [
      { title: 'How to prepare for IAS in 1 year', views: '245K', duration: '15:30' },
      { title: 'UPSC Strategy for Beginners 2024', views: '189K', duration: '22:15' }
    ],
    IT: [
      { title: 'Full Stack Development Tutorial', views: '342K', duration: '45:20' },
      { title: 'DSA Complete Course for Beginners', views: '287K', duration: '32:15' }
    ],
    NEET: [
      { title: 'NEET 2024 Preparation Strategy', views: '312K', duration: '27:30' },
      { title: 'Biology Important Topics', views: '267K', duration: '35:15' }
    ]
  };
  
  const videos = fieldVideos[req.params.fieldName.toUpperCase()] || [
    { title: 'Video lectures coming soon', views: '0', duration: '00:00' }
  ];
  
  res.json({
    success: true,
    data: videos
  });
});

module.exports = router;