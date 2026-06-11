console.log("SERVER FILE LOADED - TEST");
console.log("testing PR");
console.log("testing pr2");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/Db");

const app = express();

connectDB();

app.use(cors());
app.use((req, res, next) => {
  console.log("REQ:", req.method, req.url);
  console.log("CONTENT-TYPE:", req.headers["content-type"]);
  next();
});
app.use(express.json());

app.use("/api/auth", require("./routes/AuthRoute"));
app.use("/api/interview", require("./routes/InterviewRoute"));
app.use("/api/question", require("./routes/QuestionRoute"));
app.use("/api/submissions", require("./routes/SubmissionRoute"));

app.get("/", (req, res) => {
    res.send("Interview Platform API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});