
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

const verifyToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Please login first."
            });
        }

        const token = authHeader.split(" ")[1];

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing.");
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Ensure token contains a valid MongoDB user ID
        if (
            !decoded.user_id ||
            !mongoose.Types.ObjectId.isValid(decoded.user_id)
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid user information in token."
            });
        }

        req.user = decoded;

        next();

    } catch (error) {
        console.error("Authentication error:", error.message);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token."
        });
    }
};

module.exports = verifyToken;
