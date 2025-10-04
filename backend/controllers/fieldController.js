// const Field = require('../models/Field');

// // Get all fields
// exports.getFields = async (req, res) => {
//     try {
//         const fields = await Field.find();
//         res.json(fields);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };

// // Create new field
// exports.createField = async (req, res) => {
//     const { name, description } = req.body;
//     try {
//         const field = await Field.create({ name, description });
//         res.status(201).json(field);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };
