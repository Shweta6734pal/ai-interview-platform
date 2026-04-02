const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

// LOGIN API
router.post("/login", (req, res) => {
  const user = { id: "123" }; // dummy user

  const token = jwt.sign(user, "secret");

  res.json({ token });
});

module.exports = router;