// backend/controllers/authController.js
const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  const token = jwt.sign({ id }, process.env.JWT_SECRET || 'your-secret-key', {
    expiresIn: '30d',
  });
  console.log('🔐 Generated REAL JWT Token for user:', id);
  console.log('🔐 Token preview:', token.substring(0, 20) + '...');
  return token;
};

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { name, email, password, field } = req.body;

    console.log('📝 Registration attempt:', { name, email, field });

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      console.log('❌ User already exists:', email);
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    console.log('🔧 Creating user in database...');
    
    // Create user
    const user = await User.create({
      name,
      email,
      password,
      field
    });

    console.log('✅ User created successfully. ID:', user._id);
    console.log('✅ User details:', { 
      id: user._id, 
      name: user.name, 
      email: user.email,
      field: user.field 
    });

    // Generate REAL token
    const token = generateToken(user._id);
    
    // Create response data
    const responseData = {
      _id: user._id,
      name: user.name,
      email: user.email,
      field: user.field,
      role: user.role,
      token: token
    };

    console.log('📤 Sending REAL response to frontend:', {
      success: true,
      message: 'User registered successfully',
      data: {
        _id: responseData._id,
        name: responseData.name,
        email: responseData.email,
        token: responseData.token.substring(0, 20) + '...'
      }
    });

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: responseData
    });

  } catch (error) {
    console.error('❌ Registration ERROR:', error.message);
    console.error('❌ Full error:', error);
    
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log('🔑 Login attempt for email:', email);

    // Check if user exists and password is correct
    const user = await User.findOne({ email }).select('+password');
    
    if (user && (await user.correctPassword(password, user.password))) {
      console.log('✅ Login successful for user:', user._id);
      
      const token = generateToken(user._id);
      const responseData = {
        _id: user._id,
        name: user.name,
        email: user.email,
        field: user.field,
        role: user.role,
        token: token
      };

      console.log('📤 Sending REAL login response:', {
        _id: responseData._id,
        name: responseData.name,
        token: responseData.token.substring(0, 20) + '...'
      });

      res.json({
        success: true,
        message: 'Login successful',
        data: responseData
      });
    } else {
      console.log('❌ Invalid credentials for email:', email);
      res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }
  } catch (error) {
    console.error('❌ Login ERROR:', error.message);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// backend/controllers/authController.js - ADD THESE FUNCTIONS

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const { name, email, field } = req.body;
    
    const user = await User.findById(req.user.id);

    if (user) {
      user.name = name || user.name;
      user.email = email || user.email;
      user.field = field || user.field;

      const updatedUser = await user.save();

      res.json({
        success: true,
        message: 'Profile updated successfully',
        data: {
          _id: updatedUser._id,
          name: updatedUser.name,
          email: updatedUser.email,
          field: updatedUser.field,
          role: updatedUser.role
        }
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Change password
// @route   PUT /api/auth/password
// @access  Private
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user.id).select('+password');

    if (user && (await user.correctPassword(currentPassword, user.password))) {
      user.password = newPassword;
      await user.save();

      res.json({
        success: true,
        message: 'Password updated successfully'
      });
    } else {
      res.status(401).json({
        success: false,
        message: 'Current password is incorrect'
      });
    }
  } catch (error) {
    console.error('Password change error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};