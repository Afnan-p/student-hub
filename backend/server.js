// backend/server.js - UPDATED WITH ADMIN ROUTES
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  if (req.method === 'POST' || req.method === 'PUT') {
    console.log('Request Body:', req.body);
  }
  next();
});

// Test routes
app.get('/', (req, res) => {
  res.json({ 
    success: true,
    message: '🎓 Student Hub Backend is RUNNING!',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', (req, res) => {
  res.json({ 
    success: true,
    status: 'OK', 
    message: 'Backend is healthy!'
  });
});

// ✅ FIELD ROUTES
app.get('/api/fields', (req, res) => {
  try {
    console.log('📚 Fetching all fields');
    const fields = [
      { id: 1, name: 'Computer Science', value: 'computer-science' },
      { id: 2, name: 'Engineering', value: 'engineering' },
      { id: 3, name: 'Medicine', value: 'medicine' },
      { id: 4, name: 'Business', value: 'business' },
      { id: 5, name: 'Mathematics', value: 'mathematics' },
      { id: 6, name: 'Physics', value: 'physics' },
      { id: 7, name: 'Chemistry', value: 'chemistry' },
      { id: 8, name: 'Biology', value: 'biology' },
      { id: 9, name: 'IAS', value: 'ias' },
      { id: 10, name: 'IT', value: 'it' },
      { id: 11, name: 'NEET', value: 'neet' },
      { id: 12, name: 'Banking', value: 'banking' },
      { id: 13, name: 'SSC', value: 'ssc' },
      { id: 14, name: 'GATE', value: 'gate' }
    ];
    
    console.log(`✅ Sending ${fields.length} fields`);
    res.json({
      success: true,
      data: fields
    });
  } catch (error) {
    console.error('❌ Error fetching fields:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch fields' 
    });
  }
});

app.get('/api/fields/:fieldName', (req, res) => {
  try {
    const fieldName = req.params.fieldName;
    console.log(`📖 Fetching field: ${fieldName}`);
    
    const field = {
      name: fieldName,
      displayName: fieldName.charAt(0).toUpperCase() + fieldName.slice(1),
      description: `Comprehensive resources and study materials for ${fieldName}`,
      value: fieldName,
      resources: []
    };
    
    console.log(`✅ Sending field data for: ${fieldName}`);
    res.json({
      success: true,
      data: field
    });
  } catch (error) {
    console.error(`❌ Error fetching field ${fieldName}:`, error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch field' 
    });
  }
});

app.get('/api/materials/field/:fieldName', (req, res) => {
  try {
    const fieldName = req.params.fieldName;
    console.log(`📄 Fetching materials for field: ${fieldName}`);
    
    const materials = [
      {
        id: 1,
        title: `${fieldName} Complete Guide`,
        description: 'Comprehensive textbook covering all important topics',
        url: `/materials/${fieldName}-guide.pdf`,
        field: fieldName,
        type: 'pdf',
        pages: 150,
        level: 'Beginner'
      },
      {
        id: 2,
        title: `${fieldName} Study Notes`,
        description: 'Quick reference and revision notes',
        url: `/materials/${fieldName}-notes.pdf`,
        field: fieldName,
        type: 'pdf',
        pages: 80,
        level: 'Intermediate'
      },
      {
        id: 3,
        title: `${fieldName} Practice Questions`,
        description: 'Collection of practice problems with solutions',
        url: `/materials/${fieldName}-practice.pdf`,
        field: fieldName,
        type: 'pdf',
        pages: 120,
        level: 'Advanced'
      }
    ];
    
    console.log(`✅ Sending ${materials.length} materials for ${fieldName}`);
    res.json({
      success: true,
      data: materials
    });
  } catch (error) {
    console.error(`❌ Error fetching materials for ${fieldName}:`, error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch materials' 
    });
  }
});

app.get('/api/videos/field/:fieldName', (req, res) => {
  try {
    const fieldName = req.params.fieldName;
    console.log(`🎥 Fetching videos for field: ${fieldName}`);
    
    const videos = [
      {
        id: 1,
        title: `Complete ${fieldName} Course - Beginner to Advanced`,
        description: 'Full course covering all fundamental concepts and advanced topics',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        field: fieldName,
        duration: '2:15:30',
        instructor: 'Dr. John Smith',
        views: '1.2M',
        thumbnail: `/thumbnails/${fieldName}-course.jpg`
      },
      {
        id: 2,
        title: `${fieldName} Crash Course - 2024 Edition`,
        description: 'Quick revision of all important topics in short time',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        field: fieldName,
        duration: '45:15',
        instructor: 'Prof. Sarah Johnson',
        views: '856K',
        thumbnail: `/thumbnails/${fieldName}-crash.jpg`
      },
      {
        id: 3,
        title: `${fieldName} Problem Solving Techniques`,
        description: 'Learn effective strategies to solve complex problems',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        field: fieldName,
        duration: '1:38:45',
        instructor: 'Mr. David Wilson',
        views: '543K',
        thumbnail: `/thumbnails/${fieldName}-problems.jpg`
      }
    ];
    
    console.log(`✅ Sending ${videos.length} videos for ${fieldName}`);
    res.json({
      success: true,
      data: videos
    });
  } catch (error) {
    console.error(`❌ Error fetching videos for ${fieldName}:`, error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to fetch videos' 
    });
  }
});

// MongoDB connection
const connectDB = async () => {
  try {
    console.log('🔗 Connecting to MongoDB...');
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
  } catch (error) {
    console.error('❌ Database connection error:', error.message);
    process.exit(1);
  }
};

const PORT = process.env.PORT || 5000;

// ✅ ADDED: Import routes
const authRoutes = require('./routes/authRoutes');
const bookmarkRoutes = require('./routes/bookmarkRoutes');
const adminRoutes = require('./routes/adminRoutes');
const progressRoutes = require('./routes/progressRoutes'); // ✅ ADD PROGRESS ROUTES

// ✅ ADDED: Use routes
app.use('/api/auth', authRoutes);
app.use('/api/bookmarks', bookmarkRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/progress', progressRoutes); // ✅ FIXED: Removed syntax error

// ✅ FIXED: 404 handler - Use proper Express syntax
app.use((req, res, next) => {
  console.log(`❌ Route not found: ${req.method} ${req.originalUrl}`);
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('❌ Global Error Handler:', err);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'production' ? {} : err.message
  });
});

// Start server
app.listen(PORT, async () => {
  console.log(`\n🚀 Server running on port ${PORT}`);
  console.log(`✅ Backend is working!`);
  console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
  
  // Connect to database
  await connectDB();
  
  console.log(`\n🔗 Test URLs:`);
  console.log(`   Health: http://localhost:${PORT}/api/health`);
  console.log(`   Fields: http://localhost:${PORT}/api/fields`);
  console.log(`   Sample Field: http://localhost:${PORT}/api/fields/computer-science`);
  console.log(`   Admin Stats: http://localhost:${PORT}/api/admin/dashboard-stats`); // NEW
  console.log(`\n📚 Student Hub Backend Ready! 🎓\n`);
});