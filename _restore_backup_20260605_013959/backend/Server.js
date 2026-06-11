const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

require("dotenv").config();

const connectDB = require("./config/Db");

const app = express();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

app.use(express.json());
app.use(cors());
app.use(limiter);
app.use(helmet());

app.use("/api/auth", require("./routes/AuthRoute"));
app.use("/api/interview", require("./routes/InterviewRoute"));
app.use("/api/question", require("./routes/QuestionRoute"));
app.use("/api/submissions", require("./routes/SubmissionRoute"));

app.get("/", (req, res) => {
  res.send("Interview Platform API Running");
});

const PORT = process.env.PORT || 5000;
const requiredEnvVars = ["MONGO_URI", "JWT_SECRET"];
const missingEnvVars = requiredEnvVars.filter((name) => !process.env[name]);

if (process.env.NODE_ENV !== "test") {
  if (missingEnvVars.length > 0) {
    console.error(
      `Missing required environment variables: ${missingEnvVars.join(", ")}`
    );
    process.exit(1);
  }

  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });
    })
    .catch((error) => {
      console.error("Failed to connect to MongoDB:", error.message);
      process.exit(1);
    });
}

module.exports = app;
