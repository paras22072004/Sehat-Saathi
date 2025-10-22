const express = require("express");
const { signup, login } = require("../controllers/authcontrol.js");

const router = express.Router();

// /api/auth/signup
router.post("/signup", signup);

// /api/auth/login
router.post("/login", login);

module.exports = router;