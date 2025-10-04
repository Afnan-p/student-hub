// const Quiz = require('../models/Quiz'); // make sure path & filename match exactly

// // @desc Get all quizzes
// exports.getQuizzes = async (req, res) => {
//   try {
//     const quizzes = await Quiz.find().populate('field');
//     res.json(quizzes);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // @desc Add new quiz
// exports.addQuiz = async (req, res) => {
//   try {
//     const quiz = new Quiz({
//       question: req.body.question,
//       options: req.body.options,
//       answer: req.body.answer,
//       field: req.body.field,
//     });
//     const saved = await quiz.save();
//     res.status(201).json(saved);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
