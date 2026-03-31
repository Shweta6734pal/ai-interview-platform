const InterviewSession = require("../models/InterviewSession");
const Question = require("../models/Question");

// 1. START INTERVIEW
exports.startInterview = async (req, res) => {
  try {
    const userId = req.user.id;

    const questions = await Question.find().limit(5);

    const session = await InterviewSession.create({
      userId,
      questions: questions.map(q => q._id),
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

    const index = session.currentQuestionIndex;

    if (index >= session.questions.length) {
      return res.json({ message: "Interview completed" });
    }

    const question = session.questions[index];

    res.json({
      questionId: question._id,
      questionText: question.text,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3. SUBMIT ANSWER
exports.submitAnswer = async (req, res) => {
  try {
    const { answer } = req.body;

    const session = await InterviewSession.findById(req.params.id)
      .populate("questions");

    const index = session.currentQuestionIndex;
    const question = session.questions[index];

    let score = 0;
    if (answer.trim().toLowerCase() === question.answer.toLowerCase()) {
      score = 1;
    }

    session.answers.push({
      questionId: question._id,
      questionText: question.text,
      correctAnswer: question.answer,
      userAnswer: answer,
      score,
    });

    session.score += score;
    session.currentQuestionIndex += 1;

    await session.save();

    res.json({
      message: "Answer submitted",
      score,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 4. END INTERVIEW
exports.endInterview = async (req, res) => {
  try {
    const session = await InterviewSession.findById(req.params.id);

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