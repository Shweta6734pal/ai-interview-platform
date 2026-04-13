const express = require("express");
const router = express.Router();

const {
  startInterview,
  getCurrentQuestion,
  submitAnswer,
  endInterview,
  getDashboardSummary,
} = require("../controllers/InterviewController");

const auth = require("../middleware/AuthMiddleware");

// Routes
router.get("/dashboard/summary", getDashboardSummary);
router.post("/start", startInterview);
router.get("/:id/question", getCurrentQuestion);
router.post("/:id/answer", submitAnswer);
router.post("/:id/end",endInterview);

module.exports = router;
