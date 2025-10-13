// backend/controllers/progressController.js - COMPLETELY FIXED
const Progress = require('../models/Progress');
const Material = require('../models/Material');
const mongoose = require('mongoose');

// @desc    Get user progress for all fields
// @route   GET /api/progress
// @access  Private
exports.getUserProgress = async (req, res) => {
  try {
    console.log('🔄 Getting progress for user:', req.user.id);
    
    // ✅ REMOVED POPULATE - CAUSED BSON ERRORS
    const progress = await Progress.find({ user: req.user.id });

    console.log('📊 Found progress documents:', progress.length);

    // Initialize progress map with all fields
    const progressMap = {};
    const fields = ['IAS', 'IT', 'NEET', 'Banking', 'SSC', 'GATE'];
    
    fields.forEach(field => {
      progressMap[field] = {
        field: field,
        completedMaterials: [],
        totalTimeSpent: 0,
        skillLevel: 'beginner',
        progressPercentage: 0,
        totalMaterials: 0,
        achievements: [],
        lastActivity: new Date()
      };
    });

    // Update with actual progress data
    progress.forEach(item => {
      if (progressMap[item.field]) {
        progressMap[item.field] = {
          _id: item._id,
          field: item.field,
          completedMaterials: item.completedMaterials || [],
          totalTimeSpent: item.totalTimeSpent || 0,
          skillLevel: item.skillLevel || 'beginner',
          lastActivity: item.lastActivity || new Date(),
          achievements: item.achievements || [],
          progressPercentage: 0, // Will calculate below
          totalMaterials: 0 // Will calculate below
        };
      }
    });

    // Get total materials count for each field
    try {
      const fieldCounts = await Material.aggregate([
        {
          $group: {
            _id: '$field',
            count: { $sum: 1 }
          }
        }
      ]);

      console.log('📝 Field counts:', fieldCounts);

      // Calculate progress percentages
      fieldCounts.forEach(fieldCount => {
        const fieldName = fieldCount._id;
        if (progressMap[fieldName]) {
          progressMap[fieldName].totalMaterials = fieldCount.count;
          const completedCount = progressMap[fieldName].completedMaterials.length;
          progressMap[fieldName].progressPercentage = fieldCount.count > 0 
            ? Math.round((completedCount / fieldCount.count) * 100)
            : 0;
        }
      });

      // Ensure all fields have totalMaterials
      fields.forEach(field => {
        if (!progressMap[field].totalMaterials) {
          progressMap[field].totalMaterials = 0;
          progressMap[field].progressPercentage = 0;
        }
      });

    } catch (countError) {
      console.error('Error counting materials:', countError);
      // If counting fails, set defaults
      fields.forEach(field => {
        progressMap[field].totalMaterials = 0;
        progressMap[field].progressPercentage = 0;
      });
    }

    console.log('✅ Final progress data:', progressMap);

    res.json({
      success: true,
      data: progressMap
    });

  } catch (error) {
    console.error('❌ Get progress error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch progress data',
      error: error.message
    });
  }
};
// @desc    Get progress for specific field
// @route   GET /api/progress/field/:fieldName
// @access  Private
exports.getFieldProgress = async (req, res) => {
  try {
    const { fieldName } = req.params;
    console.log('🔄 Getting field progress for:', fieldName, 'User:', req.user.id);

    // Validate field name
    const validFields = ['IAS', 'IT', 'NEET', 'Banking', 'SSC', 'GATE'];
    if (!validFields.includes(fieldName)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid field name'
      });
    }

    let progress = await Progress.findOne({
      user: req.user.id,
      field: fieldName
    });

    console.log('📊 Found progress:', progress ? 'Yes' : 'No');

    // If no progress exists, create one
    if (!progress) {
      console.log('📝 Creating new progress document for field:', fieldName);
      progress = await Progress.create({
        user: req.user.id,
        field: fieldName,
        completedMaterials: [],
        totalTimeSpent: 0,
        skillLevel: 'beginner',
        lastActivity: new Date()
      });
    }

    // ✅ FIXED: Get total materials count
    let totalMaterials;

    // ALWAYS use real database count
    totalMaterials = await Material.countDocuments({ field: fieldName });
    console.log('📚 Real materials count for', fieldName, ':', totalMaterials);

    // If no materials, we'll handle it in frontend
    if (totalMaterials === 0) {
      console.log('ℹ️ No materials in database for', fieldName);
    }

    const completedCount = progress.completedMaterials.length;
    const progressPercentage = totalMaterials > 0 
      ? Math.round((completedCount / totalMaterials) * 100)
      : 0;

    const progressData = {
      _id: progress._id,
      field: progress.field,
      completedMaterials: progress.completedMaterials,
      totalTimeSpent: progress.totalTimeSpent,
      skillLevel: progress.skillLevel,
      lastActivity: progress.lastActivity,
      achievements: progress.achievements || [],
      totalMaterials: totalMaterials,
      completedCount: completedCount,
      progressPercentage: progressPercentage
    };

    console.log('✅ Field progress data ready');

    res.json({
      success: true,
      data: progressData
    });

  } catch (error) {
    console.error('❌ Get field progress error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch field progress',
      error: error.message
    });
  }
};

// @desc    Mark material as completed
// @route   POST /api/progress/complete
// @access  Private
exports.markMaterialCompleted = async (req, res) => {
  try {
    const { field, materialId, timeSpent = 0 } = req.body;
    
    console.log('✅ Marking material completed:', { field, materialId, timeSpent });

    // Validate required fields
    if (!field || !materialId) {
      return res.status(400).json({
        success: false,
        message: 'Field and materialId are required'
      });
    }

    // Validate field name
    const validFields = ['IAS', 'IT', 'NEET', 'Banking', 'SSC', 'GATE'];
    if (!validFields.includes(field)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid field name'
      });
    }

    // Find or create progress document
    let progress = await Progress.findOne({
      user: req.user.id,
      field: field
    });

    if (!progress) {
      console.log('📝 Creating new progress for field:', field);
      progress = await Progress.create({
        user: req.user.id,
        field: field,
        completedMaterials: [],
        totalTimeSpent: 0,
        skillLevel: 'beginner'
      });
    }

    // Check if material already completed
    const alreadyCompleted = progress.completedMaterials.some(
      item => item.materialId && item.materialId.toString() === materialId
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
      timeSpent: timeSpent,
      completedAt: new Date()
    });

    // Update total time spent
    progress.totalTimeSpent += timeSpent;

    // Update skill level based on completion count
    progress.skillLevel = calculateSkillLevel(progress.completedMaterials.length);

    // Update last activity
    progress.lastActivity = new Date();

    // Check for achievements
    await checkAchievements(progress);

    await progress.save();

    console.log('🎯 Material marked as completed successfully');

    res.json({
      success: true,
      message: 'Material marked as completed',
      data: progress
    });

  } catch (error) {
    console.error('❌ Mark material completed error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to mark material as completed',
      error: error.message
    });
  }
};

// @desc    Update study time
// @route   PUT /api/progress/time
// @access  Private
exports.updateStudyTime = async (req, res) => {
  try {
    const { field, additionalTime = 0 } = req.body;

    console.log('⏰ Updating study time:', { field, additionalTime });

    if (!field) {
      return res.status(400).json({
        success: false,
        message: 'Field is required'
      });
    }

    let progress = await Progress.findOne({
      user: req.user.id,
      field: field
    });

    if (!progress) {
      progress = await Progress.create({
        user: req.user.id,
        field: field,
        completedMaterials: [],
        totalTimeSpent: additionalTime,
        lastActivity: new Date()
      });
    } else {
      progress.totalTimeSpent += additionalTime;
      progress.lastActivity = new Date();
      await progress.save();
    }

    console.log('✅ Study time updated successfully');

    res.json({
      success: true,
      message: 'Study time updated',
      data: progress
    });

  } catch (error) {
    console.error('❌ Update study time error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update study time',
      error: error.message
    });
  }
};

// Helper function to calculate skill level
const calculateSkillLevel = (completedCount) => {
  if (completedCount >= 20) return 'advanced';
  if (completedCount >= 10) return 'intermediate';
  return 'beginner';
};

// Helper function to check and award achievements
const checkAchievements = async (progress) => {
  try {
    const achievements = [];
    const completedCount = progress.completedMaterials.length;

    // First Material Achievement
    if (completedCount === 1 && !progress.achievements.some(a => a.name === 'First Step')) {
      achievements.push({
        name: 'First Step',
        earnedAt: new Date(),
        icon: '🚀'
      });
    }

    // Fast Learner Achievement (5 materials in one day)
    const today = new Date();
    const todayCompleted = progress.completedMaterials.filter(item => {
      if (!item.completedAt) return false;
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

    // Dedicated Learner Achievement (30+ minutes study time)
    if (progress.totalTimeSpent >= 1800 && !progress.achievements.some(a => a.name === 'Dedicated Learner')) {
      achievements.push({
        name: 'Dedicated Learner',
        earnedAt: new Date(),
        icon: '⭐'
      });
    }

    // Add new achievements to progress
    if (achievements.length > 0) {
      progress.achievements.push(...achievements);
      console.log('🏆 New achievements awarded:', achievements);
    }
  } catch (error) {
    console.error('Error checking achievements:', error);
  }
};