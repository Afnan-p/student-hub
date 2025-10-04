// const Request = require('../models/Request'); // path & filename exact match


// // @desc Get all requests
// exports.getRequests = async (req, res) => {
//   try {
//     const requests = await Request.find();
//     res.json(requests);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // @desc Add new request
// exports.addRequest = async (req, res) => {
//   try {
//     const request = new Request({
//       title: req.body.title,
//       description: req.body.description,
//       user: req.user._id,
//     });
//     const saved = await request.save();
//     res.status(201).json(saved);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
