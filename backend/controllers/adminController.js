// backend/controllers/adminController.js
const User = require('../models/User');
const Material = require('../models/Material');
const Video = require('../models/Video');
const Bookmark = require('../models/Bookmark');

// Get dashboard statistics
exports.getDashboardStats = async (req, res) => {
  try {
    console.log('📊 Fetching dashboard statistics');
    
    const [
      totalUsers,
      totalMaterials,
      totalVideos,
      recentUsers,
      popularMaterials
    ] = await Promise.all([
      User.countDocuments(),
      Material.countDocuments(),
      Video.countDocuments(),
      User.find().sort({ createdAt: -1 }).limit(5).select('name email field role createdAt'),
      Material.find().sort({ viewCount: -1 }).limit(5).select('title field viewCount type')
    ]);

    const stats = {
      totalUsers,
      totalMaterials,
      totalVideos,
      recentUsers,
      popularMaterials,
      userGrowth: Math.floor(totalUsers * 0.1), // Mock growth data
      engagementRate: '75%' // Mock engagement
    };

    console.log('✅ Dashboard stats fetched successfully');
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('❌ Error fetching dashboard stats:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to fetch dashboard statistics',
      error: error.message 
    });
  }
};

// Get all users with pagination
exports.getAllUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    console.log(`👥 Fetching users - Page: ${page}, Limit: ${limit}`);

    const users = await User.find()
      .select('-password')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await User.countDocuments();

    res.json({
      success: true,
      data: {
        users,
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalUsers: total
      }
    });
  } catch (error) {
    console.error('❌ Error fetching users:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to fetch users',
      error: error.message 
    });
  }
};

// Get user by ID
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('❌ Error fetching user:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to fetch user',
      error: error.message 
    });
  }
};

// Update user
exports.updateUser = async (req, res) => {
  try {
    const { role, field, isActive } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role, field, isActive },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    console.log(`✅ User updated: ${user.email}`);
    res.json({
      success: true,
      message: 'User updated successfully',
      data: user
    });
  } catch (error) {
    console.error('❌ Error updating user:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to update user',
      error: error.message 
    });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    console.log(`✅ User deleted: ${user.email}`);
    res.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    console.error('❌ Error deleting user:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to delete user',
      error: error.message 
    });
  }
};

// Get all materials
exports.getAllMaterials = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const materials = await Material.find()
      .populate('uploadedBy', 'name email')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Material.countDocuments();

    res.json({
      success: true,
      data: {
        materials,
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalMaterials: total
      }
    });
  } catch (error) {
    console.error('❌ Error fetching materials:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to fetch materials',
      error: error.message 
    });
  }
};

// Create material
exports.createMaterial = async (req, res) => {
  try {
    const materialData = {
      ...req.body,
      uploadedBy: req.user.id
    };

    const material = await Material.create(materialData);

    res.status(201).json({
      success: true,
      message: 'Material created successfully',
      data: material
    });
  } catch (error) {
    console.error('❌ Error creating material:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to create material',
      error: error.message 
    });
  }
};

// Update material
exports.updateMaterial = async (req, res) => {
  try {
    const material = await Material.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!material) {
      return res.status(404).json({
        success: false,
        message: 'Material not found'
      });
    }

    res.json({
      success: true,
      message: 'Material updated successfully',
      data: material
    });
  } catch (error) {
    console.error('❌ Error updating material:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to update material',
      error: error.message 
    });
  }
};

// Delete material
exports.deleteMaterial = async (req, res) => {
  try {
    const material = await Material.findByIdAndDelete(req.params.id);

    if (!material) {
      return res.status(404).json({
        success: false,
        message: 'Material not found'
      });
    }

    res.json({
      success: true,
      message: 'Material deleted successfully'
    });
  } catch (error) {
    console.error('❌ Error deleting material:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to delete material',
      error: error.message 
    });
  }
};

// Similar methods for videos...
exports.getAllVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    res.json({ success: true, data: videos });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch videos' });
  }
};

exports.createVideo = async (req, res) => {
  try {
    const video = await Video.create(req.body);
    res.status(201).json({ success: true, data: video });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create video' });
  }
};

exports.updateVideo = async (req, res) => {
  try {
    const video = await Video.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: video });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update video' });
  }
};

exports.deleteVideo = async (req, res) => {
  try {
    await Video.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Video deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete video' });
  }
};

// ✅ ADDED: Progress Analytics Function
// @desc    Get progress analytics
// @route   GET /api/admin/progress-analytics
// @access  Private/Admin
exports.getProgressAnalytics = async (req, res) => {
  try {
    const Progress = require('../models/Progress');
    const User = require('../models/User');
    
    console.log('📈 Fetching progress analytics');
    
    // Get total users count
    const totalUsers = await User.countDocuments();
    
    // Get active users (users with any progress)
    const activeUsers = await Progress.distinct('user');
    
    // Calculate average progress
    const allProgress = await Progress.find().populate('completedMaterials.materialId');
    let totalProgress = 0;
    let progressCount = 0;

    allProgress.forEach(progress => {
      const completedCount = progress.completedMaterials.length;
      // Simple progress calculation (you can enhance this)
      const progressPercentage = Math.min((completedCount / 10) * 100, 100);
      totalProgress += progressPercentage;
      progressCount++;
    });

    const averageProgress = progressCount > 0 ? Math.round(totalProgress / progressCount) : 0;

    // Calculate total study time in minutes
    const totalStudyTimeResult = await Progress.aggregate([
      {
        $group: {
          _id: null,
          totalTime: { $sum: '$totalTimeSpent' }
        }
      }
    ]);
    const totalStudyTime = totalStudyTimeResult[0]?.totalTime || 0;

    // Get popular fields
    const fieldStats = await Progress.aggregate([
      {
        $group: {
          _id: '$field',
          userCount: { $addToSet: '$user' },
          totalCompleted: { $sum: { $size: '$completedMaterials' } },
          totalTime: { $sum: '$totalTimeSpent' }
        }
      },
      {
        $project: {
          name: '$_id',
          users: { $size: '$userCount' },
          progress: { 
            $round: [
              { $multiply: [{ $divide: ['$totalCompleted', { $multiply: ['$users', 10] }] }, 100] }
            , 0] 
          },
          totalTime: 1
        }
      },
      { $sort: { users: -1 } },
      { $limit: 5 }
    ]);

    // Simple engagement calculation
    const userEngagement = [
      { date: 'Mon', active: Math.floor(Math.random() * 30) + 40, completed: Math.floor(Math.random() * 20) + 20 },
      { date: 'Tue', active: Math.floor(Math.random() * 30) + 45, completed: Math.floor(Math.random() * 20) + 25 },
      { date: 'Wed', active: Math.floor(Math.random() * 30) + 50, completed: Math.floor(Math.random() * 20) + 30 },
      { date: 'Thu', active: Math.floor(Math.random() * 30) + 55, completed: Math.floor(Math.random() * 20) + 35 },
      { date: 'Fri', active: Math.floor(Math.random() * 30) + 60, completed: Math.floor(Math.random() * 20) + 40 },
      { date: 'Sat', active: Math.floor(Math.random() * 30) + 65, completed: Math.floor(Math.random() * 20) + 45 },
      { date: 'Sun', active: Math.floor(Math.random() * 30) + 70, completed: Math.floor(Math.random() * 20) + 50 }
    ];

    // Get achievements stats
    const achievementsStats = await Progress.aggregate([
      { $unwind: '$achievements' },
      {
        $group: {
          _id: '$achievements.name',
          count: { $sum: 1 },
          icon: { $first: '$achievements.icon' }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 4 }
    ]);

    const analyticsData = {
      totalUsers,
      activeUsers: activeUsers.length,
      averageProgress,
      totalStudyTime: Math.round(totalStudyTime / 60), // Convert to hours
      popularFields: fieldStats,
      userEngagement,
      topAchievements: achievementsStats.map(ach => ({
        name: ach._id,
        count: ach.count,
        icon: ach.icon
      }))
    };

    console.log('✅ Progress analytics fetched successfully');
    res.json({
      success: true,
      data: analyticsData
    });
  } catch (error) {
    console.error('❌ Error fetching progress analytics:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to fetch progress analytics',
      error: error.message 
    });
  }
};