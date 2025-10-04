// backend/models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  field: {
    type: String,
    enum: ['IAS', 'IT', 'NEET', 'Banking', 'SSC', 'GATE', 'General'],
    default: 'General'
  },
  role: {
    type: String,
    enum: ['student', 'admin'],
    default: 'student'
  },
  // ✅ FIXED: Properly closed bookmarks schema
  bookmarks: {
    materials: [{
      materialId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Material',
        required: true 
      },
      addedAt: { 
        type: Date, 
        default: Date.now 
      }
    }],
    videos: [{
      videoId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Video',
        required: true 
      },
      addedAt: { 
        type: Date, 
        default: Date.now 
      }
    }]
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
userSchema.methods.correctPassword = async function(candidatePassword, userPassword) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

module.exports = mongoose.model('User', userSchema);