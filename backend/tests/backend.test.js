const request = require("supertest");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const jwt = require("jsonwebtoken");

process.env.NODE_ENV = "test";
process.env.JWT_SECRET = "test_secret";
process.env.GEMINI_API_KEY = "test_key";

jest.mock("../utils/Ai", () => ({
  evaluateAnswer: jest.fn(),
}));

const app = require("../Server");
const User = require("../models/User");
const Question = require("../models/Question");
const InterviewSession = require("../models/InterviewSession");
const aiUtils = require("../utils/Ai");

let mongo;

const makeToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "1d" });

const makeQuestion = (overrides = {}) => ({
  topic: "DBMS",
  difficulty: "easy",
  title: "What is normalization?",
  description: "Explain normalization.",
  ...overrides,
});

const seedQuestions = async (topic = "DBMS", count = 5) => {
  const docs = Array.from({ length: count }, (_, index) =>
    makeQuestion({
      topic,
      title: `${topic} Question ${index + 1}`,
      difficulty: index % 3 === 0 ? "easy" : index % 3 === 1 ? "medium" : "hard",
    })
  );

  return Question.insertMany(docs);
};

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());

  aiUtils.evaluateAnswer.mockResolvedValue({
    score: 8,
    feedback: "Good answer.",
    rubricType: "theory",
    rubric: {
      correctness: 4,
      depth: 2,
      clarity: 1,
      examples: 1,
      completeness: 0,
    },
    strengths: ["Clear explanation"],
    improvements: ["Add more examples"],
  });
});

afterEach(async () => {
  await User.deleteMany({});
  await Question.deleteMany({});
  await InterviewSession.deleteMany({});
  jest.clearAllMocks();
});

afterAll(async () => {
  jest.restoreAllMocks();
  await mongoose.disconnect();
  await mongo.stop();
});

describe("Auth API", () => {
  test("1. registers a new user successfully", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Test User",
      email: "test@example.com",
      password: "password123",
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.email).toBe("test@example.com");
    expect(res.body.password).toBeUndefined();
  });

  test("2. rejects registration with missing fields", async () => {
    const res = await request(app).post("/api/auth/register").send({
      email: "test@example.com",
      password: "password123",
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Name, email, and password are required");
  });

  test("3. rejects registration with short password", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Test User",
      email: "test@example.com",
      password: "123",
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Password must be at least 6 characters");
  });

  test("4. rejects duplicate email registration", async () => {
    await User.create({
      name: "Existing User",
      email: "test@example.com",
      password: "hashedpassword",
    });

    const res = await request(app).post("/api/auth/register").send({
      name: "New User",
      email: "test@example.com",
      password: "password123",
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("User already exists");
  });

  test("5. logs in valid user and returns token", async () => {
    await request(app).post("/api/auth/register").send({
      name: "Login User",
      email: "login@example.com",
      password: "password123",
    });

    const res = await request(app).post("/api/auth/login").send({
      email: "login@example.com",
      password: "password123",
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeTruthy();
    expect(res.body.email).toBe("login@example.com");
  });

  test("6. rejects login with wrong password", async () => {
    await request(app).post("/api/auth/register").send({
      name: "Login User",
      email: "login@example.com",
      password: "password123",
    });

    const res = await request(app).post("/api/auth/login").send({
      email: "login@example.com",
      password: "wrongpassword",
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Invalid credentials");
  });

  test("7. rejects login with missing fields", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "login@example.com",
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Email and password are required");
  });
});

describe("Protected Interview API", () => {
  test("8. rejects protected route without token", async () => {
    const res = await request(app).get(
      `/api/interview/${new mongoose.Types.ObjectId()}/question`
    );

    expect(res.statusCode).toBe(401);
    expect(res.body.message).toBe("No token provided");
  });

  test("9. rejects protected route with bad token", async () => {
    const res = await request(app)
      .get(`/api/interview/${new mongoose.Types.ObjectId()}/question`)
      .set("Authorization", "Bearer badtoken");

    expect(res.statusCode).toBe(401);
    expect(res.body.message).toBe("Invalid or expired token");
  });

  test("10. starts interview successfully when enough questions exist", async () => {
    await seedQuestions("DBMS", 5);

    const userId = new mongoose.Types.ObjectId();
    const token = makeToken(userId);

    const res = await request(app)
      .post("/api/interview/start")
      .set("Authorization", `Bearer ${token}`)
      .send({ topic: "DBMS" });

    expect(res.statusCode).toBe(200);
    expect(res.body.sessionId).toBeTruthy();
    expect(res.body.totalQuestions).toBe(5);
  });

  test("11. rejects start interview when topic is missing", async () => {
    const userId = new mongoose.Types.ObjectId();
    const token = makeToken(userId);

    const res = await request(app)
      .post("/api/interview/start")
      .set("Authorization", `Bearer ${token}`)
      .send({});

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Topic is required");
  });

  test("12. rejects start interview when not enough questions exist", async () => {
    await seedQuestions("DBMS", 2);

    const userId = new mongoose.Types.ObjectId();
    const token = makeToken(userId);

    const res = await request(app)
      .post("/api/interview/start")
      .set("Authorization", `Bearer ${token}`)
      .send({ topic: "DBMS" });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toContain("At least 5 questions");
  });

  test("13. gets current question for session owner", async () => {
    const userId = new mongoose.Types.ObjectId();
    const token = makeToken(userId);
    const [question] = await seedQuestions("DBMS", 1);

    const session = await InterviewSession.create({
      userId,
      questions: [question._id],
      currentQuestionIndex: 0,
      score: 0,
      answers: [],
      status: "in-progress",
    });

    const res = await request(app)
      .get(`/api/interview/${session._id}/question`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.question.title).toBe(question.title);
    expect(res.body.totalQuestions).toBe(1);
  });

  test("14. prevents user from accessing another user's session", async () => {
    const ownerId = new mongoose.Types.ObjectId();
    const attackerId = new mongoose.Types.ObjectId();
    const attackerToken = makeToken(attackerId);
    const [question] = await seedQuestions("DBMS", 1);

    const session = await InterviewSession.create({
      userId: ownerId,
      questions: [question._id],
      currentQuestionIndex: 0,
      score: 0,
      answers: [],
      status: "in-progress",
    });

    const res = await request(app)
      .get(`/api/interview/${session._id}/question`)
      .set("Authorization", `Bearer ${attackerToken}`);

    expect(res.statusCode).toBe(404);
    expect(res.body.message).toBe("Session not found");
  });

  test("15. returns completed message when all questions are answered", async () => {
    const userId = new mongoose.Types.ObjectId();
    const token = makeToken(userId);
    const [question] = await seedQuestions("DBMS", 1);

    const session = await InterviewSession.create({
      userId,
      questions: [question._id],
      currentQuestionIndex: 1,
      score: 8,
      answers: [],
      status: "in-progress",
    });

    const res = await request(app)
      .get(`/api/interview/${session._id}/question`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Interview completed");
  });

  test("16. submits answer successfully", async () => {
    const userId = new mongoose.Types.ObjectId();
    const token = makeToken(userId);
    const [question] = await seedQuestions("DBMS", 1);

    const session = await InterviewSession.create({
      userId,
      questions: [question._id],
      currentQuestionIndex: 0,
      score: 0,
      answers: [],
      status: "in-progress",
    });

    const res = await request(app)
      .post(`/api/interview/${session._id}/answer`)
      .set("Authorization", `Bearer ${token}`)
      .send({ answer: "Normalization reduces redundancy and improves consistency." });

    expect(res.statusCode).toBe(200);
    expect(res.body.score).toBe(8);
    expect(res.body.nextQuestionIndex).toBe(1);

    const updatedSession = await InterviewSession.findById(session._id);
    expect(updatedSession.answers).toHaveLength(1);
    expect(updatedSession.score).toBe(8);
  });

  test("17. rejects empty answer submission", async () => {
    const userId = new mongoose.Types.ObjectId();
    const token = makeToken(userId);
    const [question] = await seedQuestions("DBMS", 1);

    const session = await InterviewSession.create({
      userId,
      questions: [question._id],
      currentQuestionIndex: 0,
      score: 0,
      answers: [],
      status: "in-progress",
    });

    const res = await request(app)
      .post(`/api/interview/${session._id}/answer`)
      .set("Authorization", `Bearer ${token}`)
      .send({ answer: "" });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe("Answer is required");
  });

  test("18. ends interview successfully", async () => {
    const userId = new mongoose.Types.ObjectId();
    const token = makeToken(userId);
    const [question] = await seedQuestions("DBMS", 1);

    const session = await InterviewSession.create({
      userId,
      questions: [question._id],
      currentQuestionIndex: 1,
      score: 8,
      answers: [
        {
          questionId: question._id,
          questionText: question.title,
          userAnswer: "Good answer",
          score: 8,
          feedback: "Good feedback",
        },
      ],
      status: "in-progress",
    });

    const res = await request(app)
      .post(`/api/interview/${session._id}/end`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.totalScore).toBe(8);
    expect(res.body.accuracy).toBe(80);
    expect(res.body.answeredQuestions).toBe(1);

    const updatedSession = await InterviewSession.findById(session._id);
    expect(updatedSession.status).toBe("completed");
  });

  test("19. prevents user from ending another user's session", async () => {
    const ownerId = new mongoose.Types.ObjectId();
    const attackerId = new mongoose.Types.ObjectId();
    const attackerToken = makeToken(attackerId);
    const [question] = await seedQuestions("DBMS", 1);

    const session = await InterviewSession.create({
      userId: ownerId,
      questions: [question._id],
      currentQuestionIndex: 0,
      score: 0,
      answers: [],
      status: "in-progress",
    });

    const res = await request(app)
      .post(`/api/interview/${session._id}/end`)
      .set("Authorization", `Bearer ${attackerToken}`);

    expect(res.statusCode).toBe(404);
    expect(res.body.message).toBe("Session not found");
  });

 test("20. dashboard returns only current user's sessions", async () => {
    const userId = new mongoose.Types.ObjectId();
    const otherUserId = new mongoose.Types.ObjectId();
    const token = makeToken(userId);
    const [question] = await seedQuestions("DBMS", 1);

    await InterviewSession.create({
      userId,
      questions: [question._id],
      currentQuestionIndex: 1,
      score: 8,
      answers: [
        {
          questionId: question._id,
          questionText: question.title,
          userAnswer: "Answer",
          score: 8,
          feedback: "Good",
        },
      ],
      status: "completed",
    });

    await InterviewSession.create({
      userId: otherUserId,
      questions: [question._id],
      currentQuestionIndex: 1,
      score: 2,
      answers: [
        {
          questionId: question._id,
          questionText: question.title,
          userAnswer: "Other answer",
          score: 2,
          feedback: "Weak",
        },
      ],
      status: "completed",
    });

    const res = await request(app)
      .get("/api/interview/dashboard/summary")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.totalSessions).toBe(1);
    expect(res.body.totalCompleted).toBe(1);
    expect(res.body.averageAccuracy).toBe(80);
    expect(res.body.bestScore).toBe(8);
  });

  test("21. rejects malformed session id when getting current question", async () => {
  const userId = new mongoose.Types.ObjectId();
  const token = makeToken(userId);

  const res = await request(app)
    .get("/api/interview/not-a-valid-id/question")
    .set("Authorization", `Bearer ${token}`);

  expect(res.statusCode).toBe(404);
  expect(res.body.message).toBe("Session not found");
});

test("22. rejects answer submission after interview is already completed", async () => {
  const userId = new mongoose.Types.ObjectId();
  const token = makeToken(userId);
  const [question] = await seedQuestions("DBMS", 1);

  const session = await InterviewSession.create({
    userId,
    questions: [question._id],
    currentQuestionIndex: 1,
    score: 8,
    answers: [
      {
        questionId: question._id,
        questionText: question.title,
        userAnswer: "Previous answer",
        score: 8,
        feedback: "Good",
      },
    ],
    status: "completed",
  });

  const res = await request(app)
    .post(`/api/interview/${session._id}/answer`)
    .set("Authorization", `Bearer ${token}`)
    .send({ answer: "Trying to submit again" });

  expect(res.statusCode).toBe(400);
  expect(res.body.message).toBe("Interview already completed");
});

test("23. starts DSA interview with exactly 3 questions", async () => {
  await Question.insertMany([
    makeQuestion({
      topic: "DSA",
      difficulty: "easy",
      type: "coding",
      title: "Easy DSA Question",
    }),
    makeQuestion({
      topic: "DSA",
      difficulty: "medium",
      type: "coding",
      title: "Medium DSA Question",
    }),
    makeQuestion({
      topic: "DSA",
      difficulty: "hard",
      type: "coding",
      title: "Hard DSA Question",
    }),
  ]);

  const userId = new mongoose.Types.ObjectId();
  const token = makeToken(userId);

  const res = await request(app)
    .post("/api/interview/start")
    .set("Authorization", `Bearer ${token}`)
    .send({ topic: "DSA" });

  expect(res.statusCode).toBe(200);
  expect(res.body.sessionId).toBeTruthy();
  expect(res.body.totalQuestions).toBe(3);
});

test("24. returned coding question includes examples, constraints, and expected complexity", async () => {
  const userId = new mongoose.Types.ObjectId();
  const token = makeToken(userId);

  const question = await Question.create({
    topic: "DSA",
    difficulty: "easy",
    type: "coding",
    title: "Two Sum",
    description: "Find two indices.",
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "2 + 7 = 9",
      },
    ],
    constraints: ["2 <= nums.length <= 10^4"],
    expectedComplexity: "O(n) time, O(n) space",
  });

  const session = await InterviewSession.create({
    userId,
    questions: [question._id],
    currentQuestionIndex: 0,
    score: 0,
    answers: [],
    status: "in-progress",
  });

  const res = await request(app)
    .get(`/api/interview/${session._id}/question`)
    .set("Authorization", `Bearer ${token}`);

  expect(res.statusCode).toBe(200);
  expect(res.body.question.type).toBe("coding");
  expect(res.body.question.examples).toHaveLength(1);
  expect(res.body.question.constraints).toContain("2 <= nums.length <= 10^4");
  expect(res.body.question.expectedComplexity).toBe("O(n) time, O(n) space");
});

test("25. dashboard ignores in-progress sessions in completed metrics", async () => {
  const userId = new mongoose.Types.ObjectId();
  const token = makeToken(userId);
  const [question] = await seedQuestions("DBMS", 1);

  await InterviewSession.create({
    userId,
    questions: [question._id],
    currentQuestionIndex: 1,
    score: 8,
    answers: [
      {
        questionId: question._id,
        questionText: question.title,
        userAnswer: "Completed answer",
        score: 8,
        feedback: "Good",
      },
    ],
    status: "completed",
  });

  await InterviewSession.create({
    userId,
    questions: [question._id],
    currentQuestionIndex: 0,
    score: 0,
    answers: [],
    status: "in-progress",
  });

  const res = await request(app)
    .get("/api/interview/dashboard/summary")
    .set("Authorization", `Bearer ${token}`);

  expect(res.statusCode).toBe(200);
  expect(res.body.totalSessions).toBe(2);
  expect(res.body.totalCompleted).toBe(1);
  expect(res.body.totalQuestionsAnswered).toBe(1);
  expect(res.body.averageAccuracy).toBe(80);
});


});
