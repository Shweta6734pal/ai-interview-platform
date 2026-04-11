const InterviewSession = require("../models/InterviewSession");
const Question = require("../models/Question");
const { evaluateAnswer } = require("../utils/Ai");

// 1. START INTERVIEW
exports.startInterview = async (req, res) => {
  try {
    const questions = await Question.find().limit(5);

    if (!questions || questions.length === 0) {
      return res.status(400).json({ message: "No questions available" });
    }

    const session = await InterviewSession.create({
      questions: questions.map((q) => q._id),
      currentQuestionIndex: 0,
      score: 0,
      answers: [],
    });

    res.status(200).json({
      message: "Interview started",
      sessionId: session._id,
    });
  } catch (err) {
    console.error("START INTERVIEW ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

// 2. GET CURRENT QUESTION
exports.getCurrentQuestion = async (req, res) => {
  try {
    const session = await InterviewSession.findById(req.params.id).populate("questions");

    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    const index = session.currentQuestionIndex;

    if (index >= session.questions.length) {
      return res.json({ message: "Interview completed" });
    }

    const question = session.questions[index];

    res.status(200).json({
      questionId: question._id,
      questionText: question.title,
      description: question.description || "",
    });
  } catch (err) {
    console.error("GET QUESTION ERROR:", err);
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

    const session = await InterviewSession.findById(req.params.id).populate("questions");

    if (!session) {
      return res.status(404).json({ message: "Session not found" });
    }

    const index = session.currentQuestionIndex;

    if (index >= session.questions.length) {
      return res.status(400).json({ message: "Interview already completed" });
    }

    const question = session.questions[index];

    const aiResult = await evaluateAnswer(question.title, answer);

    session.answers.push({
      questionId: question._id,
      questionText: question.title,
      userAnswer: answer,
      score: aiResult.score,
      feedback: aiResult.feedback,
    });

    session.score += aiResult.score;
    session.currentQuestionIndex += 1;

    await session.save();

    res.status(200).json({
      message: "Answer submitted",
      score: aiResult.score,
      nextQuestionIndex: session.currentQuestionIndex,
    });
  } catch (err) {
    console.error("SUBMIT ANSWER ERROR:", err);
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

    res.status(200).json({
  message: "Interview ended",
  totalScore: session.score,
  totalQuestions: session.questions.length,
  answers: session.answers,
});

  } catch (err) {
    console.error("END INTERVIEW ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};
