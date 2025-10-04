// backend/routes/testRoutes.js
const express = require('express');
const router = express.Router();

// Simple test route
router.get('/hello', (req, res) => {
  res.json({ 
    success: true,
    message: 'Hello from test route!'
  });
});

module.exports = router;