const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    field: { type: mongoose.Schema.Types.ObjectId, ref: 'Field', required: true },
    fileUrl: { type: String, required: true }, // PDF or Notes URL
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Material', materialSchema);
