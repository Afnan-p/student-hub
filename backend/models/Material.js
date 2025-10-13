// backend/models/Material.js - CORRECTED
const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true 
    },
    description: { 
        type: String 
    },
    field: { 
        type: String, 
        required: true,
        enum: ['IAS', 'IT', 'NEET', 'Banking', 'SSC', 'GATE']
    },
    fileUrl: { 
        type: String, 
        required: true 
    },
    uploadedBy: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User' 
    },
    type: {
        type: String,
        enum: ['pdf', 'video', 'notes', 'quiz'],
        default: 'pdf'
    },
    duration: {
        type: Number,
        default: 0
    },
    difficulty: {
        type: String,
        enum: ['easy', 'medium', 'hard'],
        default: 'medium'
    }
}, { 
    timestamps: true 
});

// CORRECTED: Remove the transform that deletes _id
materialSchema.set('toJSON', {
    virtuals: true
});

module.exports = mongoose.model('Material', materialSchema);