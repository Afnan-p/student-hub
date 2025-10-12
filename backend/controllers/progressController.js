// backend/controllers/progressController.js
const Progress = require('../models/Progress');
const Material = require('../models/Material');

// @desc    Get user progress for all fields
// @route   GET /api/progress
// @access  Private
exports.getUserProgress = async (req, res) => {
  try {
    const progress = await Progress.find({ user: req.user.id })
      .populate('completedMaterials.materialId');

    // Transform data for frontend
    const progressMap = {};
    progress.forEach(item => {
      progressMap[item.field] = {
        _id: item._id,
        field: item.field,
        completedMaterials: item.completedMaterials,
        totalTimeSpent: item.totalTimeSpent,
        skillLevel: item.skillLevel,
        lastActivity: item.lastActivity,
        achievements: item.achievements,
        progressPercentage: calculateProgressPercentage(item),
        totalMaterials: 0 // We'll calculate this next
      };
    });

    // Get total materials count for each field
    const fieldCounts = await Material.aggregate([
      {
        $group: {
          _id: '$field',
          count: { $sum: 1 }
        }
      }
    ]);

    // Add total materials count to progress
    fieldCounts.forEach(field => {
      if (progressMap[field._id]) {
        progressMap[field._id].totalMaterials = field.count;
        progressMap[field._id].progressPercentage = Math.round(
          (progressMap[field._id].completedMaterials.length / field.count) * 100
        );
      }
    });

    res.json({
      success: true,
      data: progressMap
    });
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch progress data'
    });
  }
};

// @desc    Get progress for specific field
// @route   GET /api/progress/field/:fieldName
// @access  Private
exports.getFieldProgress = async (req, res) => {
  try {
    const { fieldName } = req.params;

    let progress = await Progress.findOne({
      user: req.user.id,
      field: fieldName
    }).populate('completedMaterials.materialId');

    // If no progress exists, create one
    if (!progress) {
      progress = await Progress.create({
        user: req.user.id,
        field: fieldName,
        completedMaterials: [],
        totalTimeSpent: 0,
        skillLevel: 'beginner'
      });
    }

    // Get total materials count for this field
    const totalMaterials = await Material.countDocuments({ field: fieldName });

    const progressData = {
      _id: progress._id,
      field: progress.field,
      completedMaterials: progress.completedMaterials,
      totalTimeSpent: progress.totalTimeSpent,
      skillLevel: progress.skillLevel,
      lastActivity: progress.lastActivity,
      achievements: progress.achievements,
      totalMaterials: totalMaterials,
      progressPercentage: Math.round(
        (progress.completedMaterials.length / totalMaterials) * 100
      )
    };

    res.json({
      success: true,
      data: progressData
    });
  } catch (error) {
    console.error('Get field progress error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch field progress'
    });
  }
};

// @desc    Mark material as completed
// @route   POST /api/progress/complete
// @access  Private
exports.markMaterialCompleted = async (req, res) => {
  try {
    const { field, materialId, timeSpent } = req.body;

    // Find or create progress document
    let progress = await Progress.findOne({
      user: req.user.id,
      field: field
    });

    if (!progress) {
      progress = await Progress.create({
        user: req.user.id,
        field: field,
        completedMaterials: [],
        totalTimeSpent: 0
      });
    }

    // Check if material already completed
    const alreadyCompleted = progress.completedMaterials.some(
      item => item.materialId.toString() === materialId
    );

    if (alreadyCompleted) {
      return res.status(400).json({
        success: false,
        message: 'Material already marked as completed'
      });
    }

    // Add to completed materials
    progress.completedMaterials.push({
      materialId: materialId,
      timeSpent: timeSpent || 0
    });

    // Update total time spent
    progress.totalTimeSpent += timeSpent || 0;

    // Update skill level based on completion count
    progress.skillLevel = calculateSkillLevel(progress.completedMaterials.length);

    // Update last activity
    progress.lastActivity = new Date();

    // Check for achievements
    await checkAchievements(progress);

    await progress.save();

    // Populate the completed material for response
    await progress.populate('completedMaterials.materialId');

    res.json({
      success: true,
      message: 'Material marked as completed',
      data: progress
    });
  } catch (error) {
    console.error('Mark material completed error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to mark material as completed'
    });
  }
};

// @desc    Update study time
// @route   PUT /api/progress/time
// @access  Private
exports.updateStudyTime = async (req, res) => {
  try {
    const { field, additionalTime } = req.body;

    let progress = await Progress.findOne({
      user: req.user.id,
      field: field
    });

    if (!progress) {
      progress = await Progress.create({
        user: req.user.id,
        field: field,
        completedMaterials: [],
        totalTimeSpent: additionalTime
      });
    } else {
      progress.totalTimeSpent += additionalTime;
      progress.lastActivity = new Date();
      await progress.save();
    }

    res.json({
      success: true,
      message: 'Study time updated',
      data: progress
    });
  } catch (error) {
    console.error('Update study time error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update study time'
    });
  }
};

// Helper function to calculate skill level
const calculateSkillLevel = (completedCount) => {
  if (completedCount >= 20) return 'advanced';
  if (completedCount >= 10) return 'intermediate';
  return 'beginner';
};

// Helper function to calculate progress percentage
const calculateProgressPercentage = (progress, totalMaterials = 0) => {
  if (totalMaterials === 0) return 0;
  return Math.round((progress.completedMaterials.length / totalMaterials) * 100);
};


// Helper function to check and award achievements
const checkAchievements = async (progress) => {
  const achievements = [];
  const completedCount = progress.completedMaterials.length;

  // First Material Achievement
  if (completedCount === 1) {
    achievements.push({
      name: 'First Step',
      earnedAt: new Date(),
      icon: '🚀'
    });
  }

  // Fast Learner Achievement (5 materials in one day)
  const today = new Date();
  const todayCompleted = progress.completedMaterials.filter(item => {
    const completedDate = new Date(item.completedAt);
    return completedDate.toDateString() === today.toDateString();
  });

  if (todayCompleted.length >= 5 && !progress.achievements.some(a => a.name === 'Fast Learner')) {
    achievements.push({
      name: 'Fast Learner',
      earnedAt: new Date(),
      icon: '⚡'
    });
  }

  // Add new achievements to progress
  if (achievements.length > 0) {
    progress.achievements.push(...achievements);
  }
};