const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const createAuthResponse = (user, rememberMe) => ({
  token: jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
    expiresIn: rememberMe ? "30d" : "12h",
  }),
  user: { id: user.id, email: user.email },
});

const register = async (req, res, next) => {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = req.body?.password;

  if (!emailPattern.test(email)) return res.status(400).json({ message: "Enter a valid email address" });
  if (typeof password !== "string" || password.length < 8) {
    return res.status(400).json({ message: "Password must be at least 8 characters" });
  }
  if (Buffer.byteLength(password, "utf8") > 72) {
    return res.status(400).json({ message: "Password must be 72 UTF-8 bytes or fewer" });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ email, passwordHash });
    res.status(201).json(createAuthResponse(user, true));
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "An account with this email already exists" });
    next(error);
  }
};

const login = async (req, res, next) => {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = req.body?.password;
  if (
    !emailPattern.test(email) ||
    typeof password !== "string" ||
    Buffer.byteLength(password, "utf8") > 72
  ) {
    return res.status(400).json({ message: "Enter a valid email address and password" });
  }

  try {
    const user = await User.findOne({ email }).select("+passwordHash");
    const validPassword = user && await bcrypt.compare(password, user.passwordHash);
    if (!validPassword) return res.status(401).json({ message: "Invalid email or password" });

    res.status(200).json(createAuthResponse(user, req.body.rememberMe === true));
  } catch (error) {
    next(error);
  }
};

const getCurrentUser = (req, res) => {
  res.status(200).json({ user: { id: req.user.id, email: req.user.email } });
};

module.exports = { register, login, getCurrentUser };
