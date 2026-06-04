const { z } = require("zod");

const topicSchema = z.preprocess(
  (val) => (typeof val === "string" ? val : ""),
  z.string()
    .min(1, "Topic is required")
    .refine(
      (value) => ["DSA", "OOPS", "DBMS", "OS", "CN", "System Design"].includes(value),
      {
        message: "Invalid topic selected",
      }
    )
);

const startInterviewSchema = z.object({
  topic: topicSchema,
});

const submitAnswerSchema = z.object({
  answer: z
    .string()
    .trim()
    .min(1, "Answer is required"),
});

module.exports = {
  startInterviewSchema,
  submitAnswerSchema,
};