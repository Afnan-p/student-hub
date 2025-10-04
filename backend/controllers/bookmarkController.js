// backend/controllers/bookmarkController.js
const Bookmark = require('../models/Bookmark');

// @desc    Get user's bookmarks
// @route   GET /api/bookmarks
// @access  Private
exports.getBookmarks = async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: bookmarks
    });
  } catch (error) {
    console.error('Get bookmarks error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Add bookmark
// @route   POST /api/bookmarks
// @access  Private
exports.addBookmark = async (req, res) => {
  try {
    const { title, description, url, type, field, itemId } = req.body;

    // Check if already bookmarked
    const existingBookmark = await Bookmark.findOne({
      user: req.user.id,
      itemId: itemId
    });

    if (existingBookmark) {
      return res.status(400).json({
        success: false,
        message: 'Already bookmarked'
      });
    }

    const bookmark = await Bookmark.create({
      user: req.user.id,
      title,
      description,
      url,
      type,
      field,
      itemId
    });

    res.status(201).json({
      success: true,
      message: 'Bookmark added successfully',
      data: bookmark
    });
  } catch (error) {
    console.error('Add bookmark error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Remove bookmark
// @route   DELETE /api/bookmarks/:id
// @access  Private
exports.removeBookmark = async (req, res) => {
  try {
    const bookmark = await Bookmark.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!bookmark) {
      return res.status(404).json({
        success: false,
        message: 'Bookmark not found'
      });
    }

    await Bookmark.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Bookmark removed successfully'
    });
  } catch (error) {
    console.error('Remove bookmark error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};