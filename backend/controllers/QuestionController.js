const Question = require("../models/Question");

// ➤ Add Question
exports.addQuestion = async (req, res) => {
    try {
        const { title, description, topic, difficulty } = req.body;

        const question = await Question.create({
            title,
            description,
            topic,
            difficulty
        });

        res.status(201).json(question);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ➤ Get All Questions OR Filter by Topic
exports.getQuestions = async (req, res) => {
    try {
        const { topic } = req.query;

        let filter = {};
        if (topic) {
            filter.topic = topic;
        }

        const questions = await Question.find(filter);

        res.status(200).json(questions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};