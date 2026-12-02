
const express = require("express");
const { OAuth2Client } = require("google-auth-library");
const jwt = require("jsonwebtoken");
const { User } = require("../models");

const router = express.Router();

const googleClient = new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID
);

// GOOGLE LOGIN
router.post("/google", async (req, res) => {
    try {
        const { credential } = req.body;

        if (!credential) {
            return res.status(400).json({
                success: false,
                message: "Google credential is required."
            });
        }

        if (!process.env.GOOGLE_CLIENT_ID) {
            throw new Error("GOOGLE_CLIENT_ID is missing.");
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing.");
        }

        // Verify Google ID token
        const ticket = await googleClient.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID
        });

        const payload = ticket.getPayload();

        if (!payload || !payload.sub || !payload.email) {
            return res.status(401).json({
                success: false,
                message: "Invalid Google account information."
            });
        }

        if (payload.email_verified !== true) {
            return res.status(401).json({
                success: false,
                message: "Please use a verified Google email."
            });
        }

        // Find existing user or create a new one
        let user = await User.findOne({
            googleId: payload.sub
        });

        if (!user) {
            user = await User.findOne({
                email: payload.email
            });

            if (user) {
                // Link existing account to Google
                user.googleId = payload.sub;
                user.full_name = payload.name || user.full_name;
                user.picture = payload.picture || "";
                await user.save();
            } else {
                user = await User.create({
                    googleId: payload.sub,
                    full_name: payload.name || "Student",
                    email: payload.email,
                    picture: payload.picture || ""
                });
            }
        }

        // Generate JWT using MongoDB user ID
        const token = jwt.sign(
            {
                user_id: user._id.toString(),
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        return res.status(200).json({
            success: true,
            message: "Google login successful!",
            token: token,
            user: {
                user_id: user._id,
                full_name: user.full_name,
                email: user.email,
                picture: user.picture
            }
        });

    } catch (error) {
        console.error("Google authentication error:", error);

        return res.status(401).json({
            success: false,
            message: "Google authentication failed."
        });
    }
});

module.exports = router;
