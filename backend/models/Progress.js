// backend/models/Progress.js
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
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Material'
    },
    completedAt: {
      type: Date,
      default: Date.now
    },
    timeSpent: Number // in seconds
  }],
  totalTimeSpent: {
    type: Number,
    default: 0 // in seconds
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
    earnedAt: Date,
    icon: String
  }]
}, {
  timestamps: true
});

// Compound index to ensure one progress document per user-field combination
progressSchema.index({ user: 1, field: 1 }, { unique: true });

module.exports = mongoose.model('Progress', progressSchema);