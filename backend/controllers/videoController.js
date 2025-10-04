// const Video = require('../models/Video');

// // Get all videos
// exports.getVideos = async (req, res) => {
//     try {
//         const videos = await Video.find().populate('field', 'name');
//         res.json(videos);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };

// // Create new video
// exports.createVideo = async (req, res) => {
//     const { title, description, field, videoUrl, uploadedBy } = req.body;
//     try {
//         const video = await Video.create({ title, description, field, videoUrl, uploadedBy });
//         res.status(201).json(video);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };
