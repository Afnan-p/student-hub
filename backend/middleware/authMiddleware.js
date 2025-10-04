// // backend/middleware/authMiddleware.js
// const jwt = require('jsonwebtoken');
// const User = require('../models/User');

// exports.protect = async (req, res, next) => {
//   try {
//     let token;

//     if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
//       token = req.headers.authorization.split(' ')[1];
//     }

//     if (!token) {
//       return res.status(401).json({
//         success: false,
//         message: 'Not authorized to access this route'
//       });
//     }

//     try {
//       const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
//       req.user = await User.findById(decoded.id);
//       next();
//     } catch (error) {
//       return res.status(401).json({
//         success: false,
//         message: 'Not authorized to access this route'
//       });
//     }
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// };


// backend/middleware/authMiddleware.js - WITH DEBUG LOGS
const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req, res, next) => {
  try {
    let token;

    console.log('🛡️ Auth Middleware - Headers:', req.headers.authorization); // ✅ DEBUG

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
      console.log('🛡️ Token extracted:', token ? 'YES' : 'NO'); // ✅ DEBUG
    }

    if (!token) {
      console.log('❌ No token provided'); // ✅ DEBUG
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this route'
      });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
      console.log('✅ Token decoded for user:', decoded.id); // ✅ DEBUG
      
      req.user = await User.findById(decoded.id);
      
      if (!req.user) {
        console.log('❌ User not found in database'); // ✅ DEBUG
        return res.status(401).json({
          success: false,
          message: 'User not found'
        });
      }
      
      console.log('✅ User authenticated:', req.user.email); // ✅ DEBUG
      next();
    } catch (error) {
      console.log('❌ Token verification failed:', error.message); // ✅ DEBUG
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this route'
      });
    }
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};