
const express = require("express");
const { User } = require("../models");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

// GET: Fetch logged-in student's profile
router.get("/", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.user_id)
      .select("-__v");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Student account not found"
      });
    }

    return res.status(200).json({
      success: true,
      profile: user
    });

  } catch (error) {
    console.error("Profile fetch error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch profile"
    });
  }
});

// PUT: Update logged-in student's profile
router.put("/", verifyToken, async (req, res) => {
  try {
    const allowedFields = [
      "full_name",
      "phone",
      "location",
      "college",
      "course",
      "study_year",
      "linkedin",
      "github",
      "bio"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        if (typeof req.body[field] !== "string") {
          return res.status(400).json({
            success: false,
            message: `Invalid value for ${field}`
          });
        }

        updates[field] = req.body[field].trim();
      }
    }

    if (updates.full_name !== undefined &&
        !updates.full_name) {
      return res.status(400).json({
        success: false,
        message: "Full name cannot be empty"
      });
    }

    if (updates.bio && updates.bio.length > 500) {
      return res.status(400).json({
        success: false,
        message: "Bio cannot exceed 500 characters"
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user.user_id,
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    ).select("-__v");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Student account not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      profile: user
    });

  } catch (error) {
    console.error("Profile update error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update profile"
    });
  }
});

module.exports = router;
