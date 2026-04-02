const InterviewSession = require("../models/InterviewSession");
const Question = require("../models/Question");


// 1. START INTERVIEW
exports.startInterview = async (req, res) => {
  try {
    const userId = req.user.id;

    const questions = await Question.find().limit(5);

    if (questions.length === 0) {
      return res.status(400).json({ message: "No questions available" });
    }

    const session = await InterviewSession.create({
      userId,
      questions: questions.map(q => q._id),
      currentQuestionIndex: 0,
      score: 0,
      answers: []
    });

    res.json({
      message: "Interview started",
      sessionId: session._id,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// 2. GET CURRENT QUESTION
exports.getCurrentQuestion = async (req, res) => {
  try {
    const session = await InterviewSession.findById(req.params.id)
      .populate("questions");

    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    const index = session.currentQuestionIndex;

    if (index >= session.questions.length) {
      return res.json({ message: "Interview completed" });
    }

    const question = session.questions[index];

    res.json({
      questionId: question._id,
      questionText: question.title,   // ✅ FIXED
      description: question.description || ""
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// 3. SUBMIT ANSWER
exports.submitAnswer = async (req, res) => {
  try {
    const { answer } = req.body;

    if (!answer) {
      return res.status(400).json({ message: "Answer is required" });
    }

    const session = await InterviewSession.findById(req.params.id)
      .populate("questions");

    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    const index = session.currentQuestionIndex;

    if (index >= session.questions.length) {
      return res.status(400).json({ message: "Interview already completed" });
    }

    const question = session.questions[index];

    // ⚠️ TEMP scoring logic (no AI yet)
    let score = 0;

    // If you later add correctAnswer field, use it here
    if (question.answer && answer.trim().toLowerCase() === question.answer.toLowerCase()) {
      score = 1;
    }

    session.answers.push({
      questionId: question._id,
      questionText: question.title,
      userAnswer: answer,
      score,
    });

    session.score += score;
    session.currentQuestionIndex += 1;

    await session.save();

    res.json({
      message: "Answer submitted",
      score,
      nextQuestionIndex: session.currentQuestionIndex
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// 4. END INTERVIEW
exports.endInterview = async (req, res) => {
  try {
    const session = await InterviewSession.findById(req.params.id);

    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    session.status = "completed";

    await session.save();

    res.json({
      message: "Interview ended",
      totalScore: session.score,
      totalQuestions: session.questions.length,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};