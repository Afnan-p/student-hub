const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    field: { type: mongoose.Schema.Types.ObjectId, ref: 'Field', required: true },
    videoUrl: { type: String, required: true }, // YouTube link
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Video', videoSchema);
