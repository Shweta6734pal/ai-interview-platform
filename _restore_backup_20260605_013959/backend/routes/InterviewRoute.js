const express = require("express");
const router = express.Router();
const validate = require("../middleware/Validate");

const {
  startInterviewSchema,
  submitAnswerSchema,
} = require("../validations/interviewValidation");

const {
  startInterview,
  getCurrentQuestion,
  submitAnswer,
  endInterview,
  getDashboardSummary,
} = require("../controllers/InterviewController");

const auth = require("../middleware/AuthMiddleware");

router.post("/start", auth, validate(startInterviewSchema), startInterview);
router.post("/:id/answer", auth, validate(submitAnswerSchema), submitAnswer);
router.get("/dashboard/summary", auth, getDashboardSummary);
router.get("/:id/question", auth, getCurrentQuestion);
router.post("/:id/end", auth, endInterview);

module.exports = router;
