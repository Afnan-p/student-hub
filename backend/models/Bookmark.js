// backend/models/Bookmark.js
const mongoose = require('mongoose');

const bookmarkSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: String,
  url: String,
  type: {
    type: String,
    enum: ['material', 'video'],
    required: true
  },
  field: String,
  itemId: String // For storing the ID from materials/videos
}, {
  timestamps: true
});

// Prevent duplicate bookmarks
bookmarkSchema.index({ user: 1, itemId: 1 }, { unique: true });

module.exports = mongoose.model('Bookmark', bookmarkSchema);