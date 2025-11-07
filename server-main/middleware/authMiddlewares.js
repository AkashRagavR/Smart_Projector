const jwt = require("jsonwebtoken");

exports.authMiddleware = (req, res, next) => {
  try {
    // Authorization header looks like: "Bearer <token>"
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1]; // take only the token part
    if (!token) {
      return res.status(401).json({ message: "Invalid token format" });
    }

    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to request
    req.user = decoded;

    // Pass control to the next middleware/route
    next();
  } catch (err) {
    console.error("JWT verification failed:", err.message);
    return res.status(401).json({ message: "Unauthorized: Invalid or expired token" });
  }
};

// requireAdmin middleware: must be used after authMiddleware has run and set req.user
exports.requireAdmin = (req, res, next) => {
  try {
    const user = req.user;
    if (!user) return res.status(401).json({ message: "Unauthorized" });

    const role = (user.role || "").toString().toLowerCase();
    if (role === "admin") return next();

    return res.status(403).json({ message: "Forbidden: admin role required" });
  } catch (err) {
    console.error("requireAdmin error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

