
const express = require("express");
const { Assessment } = require("../models");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

// GET /api/dashboard
router.get("/", verifyToken, async (req, res) => {
    try {
        const userId = req.user.user_id;

        // Get the logged-in student's latest assessment
        const assessment = await Assessment.findOne({
            user_id: userId
        }).sort({
            createdAt: -1
        });

        // No assessment found
        if (!assessment) {
            return res.status(200).json({
                success: true,
                message: "No assessments found. Please take an assessment.",
                assessment: null,
                summary: {
                    totalSkills: 0,
                    strongSkills: 0,
                    skillsToImprove: 0
                },
                skills: []
            });
        }

        // Get saved skill results
        const skills = assessment.results || [];

        // Calculate strong skills
        const strong = skills.filter(
            skill =>
                Number(skill.current_level) >=
                Number(skill.required_level)
        ).length;

        const needsImprovement = skills.length - strong;

        // Send dashboard information
        return res.status(200).json({
            success: true,

            assessment: {
                assessment_id: assessment._id,
                career_id: assessment.career_id,
                career_name: assessment.career_name,
                assessment_date: assessment.createdAt,
                test_summary: assessment.test_summary || null
            },

            summary: {
                totalSkills: skills.length,
                strongSkills: strong,
                skillsToImprove: needsImprovement
            },

            skills: skills.map(skill => ({
                skill_id: skill.skill_id,
                skill_name: skill.skill_name,
                current_level: skill.current_level,
                required_level: skill.required_level,
                gap: Math.max(
                    0,
                    skill.required_level - skill.current_level
                )
            }))
        });

    } catch (error) {
        console.error("Dashboard error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load dashboard."
        });
    }
});

module.exports = router;
