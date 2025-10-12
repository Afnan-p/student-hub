// backend/middleware/adminAuth.js
const adminAuth = (req, res, next) => {
  console.log('🔐 Admin auth middleware - Checking role:', req.user?.role);
  
  if (req.user && req.user.role === 'admin') {
    console.log('✅ Admin access granted');
    next();
  } else {
    console.log('❌ Admin access denied');
    return res.status(403).json({ 
      success: false,
      message: 'Admin access required' 
    });
  }
};

module.exports = { adminAuth };