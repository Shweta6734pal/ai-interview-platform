const express = require("express");
const router = express.Router();

const {
    addQuestion,
    getQuestions
} = require("../controllers/QuestionController");

// Add Question
router.post("/", addQuestion);

// Get Questions (all or filtered)
router.get("/", getQuestions);

module.exports = router;