const jwt = require("jsonwebtoken");
const User = require("../models/User");

const authenticate = async (req, res, next) => {
  const authorization = req.get("authorization") || "";
  const match = authorization.match(/^Bearer\s+(\S+)$/i);
  if (!match) return res.status(401).json({ message: "Authentication required" });

  let payload;
  try {
    payload = jwt.verify(match[1], process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ message: "Invalid or expired session. Please sign in again." });
  }

  if (!payload || typeof payload !== "object" || typeof payload.sub !== "string") {
    return res.status(401).json({ message: "Invalid or expired session. Please sign in again." });
  }

  try {
    const user = await User.findById(payload.sub).select("_id email");
    if (!user) return res.status(401).json({ message: "Invalid or expired session. Please sign in again." });
    req.user = { id: user.id, email: user.email };
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authenticate;
