// src/middleware/authMiddleware.js
const admin = require("../config/firebase"); // Use shared instance

const authenticateUser = async (req, res, next) => {
  const token = req.header("Authorization")?.split("Bearer ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized - No token provided" });

  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    req.user = decodedToken;
    next();
  } catch (error) {
    return res.status(403).json({ error: "Invalid or expired token" });
  }
};

module.exports = authenticateUser;
