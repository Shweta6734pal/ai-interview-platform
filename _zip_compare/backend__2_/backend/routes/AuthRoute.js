const express = require("express");
const router = express.Router();
const validate = require("../middleware/Validate");
const { signupSchema, loginSchema } = require("../validations/authValidation");

const { registerUser, loginUser } = require("../controllers/AuthController");

router.post("/register", validate(signupSchema), registerUser);
router.post("/login", validate(loginSchema), loginUser);

module.exports = router;
