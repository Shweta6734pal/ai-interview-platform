const { z } = require("zod");

const loginSchema = z.object({
  email: z.preprocess(
    (val) => (typeof val === "string" ? val : ""),
    z.string().min(1, "Email and password are required").email("Invalid email format")
  ),

  password: z.preprocess(
    (val) => (typeof val === "string" ? val : ""),
    z.string().min(1, "Email and password are required")
  ),
});

const signupSchema = z.object({
    name: z.preprocess(
      (val) => (typeof val === "string" ? val : ""),
      z.string().min(1, "Name, email, and password are required").min(2, "Name must be at least 2 characters")
    ),

    email: z.preprocess(
      (val) => (typeof val === "string" ? val : ""),
      z.string().min(1, "Name, email, and password are required").email("Invalid email format")
    ),

    password: z.preprocess(
      (val) => (typeof val === "string" ? val : ""),
      z.string()
        .min(1, "Name, email, and password are required")
        .min(6, "Password must be at least 6 characters")
    ),
});

module.exports = {
    signupSchema,
    loginSchema,
};