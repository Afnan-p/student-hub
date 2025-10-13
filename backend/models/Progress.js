// backend/models/Progress.js - CORRECTED VERSION
const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  field: {
    type: String,
    required: true,
    enum: ['IAS', 'IT', 'NEET', 'Banking', 'SSC', 'GATE']
  },
  completedMaterials: [{
    materialId: {
      type: String, // ✅ CHANGE FROM ObjectId TO String
      required: true
    },
    completedAt: {
      type: Date,
      default: Date.now
    },
    timeSpent: {
      type: Number,
      default: 0
    }
  }],
  totalTimeSpent: {
    type: Number,
    default: 0
  },
  skillLevel: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner'
  },
  lastActivity: {
    type: Date,
    default: Date.now
  },
  achievements: [{
    name: String,
    earnedAt: {
      type: Date,
      default: Date.now
    },
    icon: String
  }]
}, {
  timestamps: true
});

// Compound index
progressSchema.index({ user: 1, field: 1 }, { unique: true });

module.exports = mongoose.model('Progress', progressSchema);