//const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ message: "No token" });
        }

        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({ message: "Invalid token format" });
        }

        // TEMP (since you're using dummy login)
        req.user = { id: "507f1f77bcf86cd799439011" };

        next();
    } catch (error) {
        res.status(401).json({ message: "Auth failed" });
    }
};

module.exports = authMiddleware; 