// const Material = require('../models/Material');

// // Get all materials
// exports.getMaterials = async (req, res) => {
//     try {
//         const materials = await Material.find().populate('field', 'name');
//         res.json(materials);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };

// // Create new material
// exports.createMaterial = async (req, res) => {
//     const { title, description, field, fileUrl, uploadedBy } = req.body;
//     try {
//         const material = await Material.create({ title, description, field, fileUrl, uploadedBy });
//         res.status(201).json(material);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };
