
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const  blog = require("../models/blog.model")

const authmiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return res.status(401).json({ success: false, message: "Access denied. No token provided" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({ success: false, message: "Token missing" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secretKey");

    // Fetch full user from DB
    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    req.user = user; // now req.user contains all fields: dp, username, email, etc.
    next();

  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ success: false, message: "Token expired. Please login again." });
    } else if (err.name === "JsonWebTokenError") {
      return res.status(400).json({ success: false, message: "Invalid token" });
    } else {
      return res.status(500).json({ success: false, message: "Something went wrong", error: err.message });
    }
  }
};

module.exports = authmiddleware;
