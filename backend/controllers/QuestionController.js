const Question = require("../models/Question");

// ➤ Add Question
exports.addQuestion = async (req, res) => {
    try {
        const { title, description, topic, difficulty } = req.body;

        // Basic validation
        if (!title || !topic || !difficulty) {
            return res.status(400).json({
                message: "Title, topic and difficulty are required"
            });
        }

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
        const { topic, difficulty } = req.query;

        let filter = {};

        if (topic) {
            filter.topic = topic;
        }

        if (difficulty) {
            filter.difficulty = difficulty;
        }

        const questions = await Question.find(filter);

        res.status(200).json(questions);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// ➤ Get Single Question (IMPORTANT for interview flow)
exports.getQuestionById = async (req, res) => {
    try {
        const { id } = req.params;

        const question = await Question.findById(id);

        if (!question) {
            return res.status(404).json({
                message: "Question not found"
            });
        }

        res.status(200).json(question);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};