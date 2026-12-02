
const express = require("express");
const { Assessment } = require("../models");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

// GET /api/roadmap
router.get("/", verifyToken, async (req, res) => {
    try {
        const userId = req.user.user_id;

        // Find the student's latest assessment
        const assessment = await Assessment.findOne({
            user_id: userId
        }).sort({
            createdAt: -1
        });

        // Check whether an assessment exists
        if (!assessment) {
            return res.status(200).json({
                success: true,
                message: "Please complete an assessment first.",
                roadmap: []
            });
        }

        // Get skills from the assessment
        const skills = assessment.results || [];

        // Identify skills that need improvement
        const improvementSkills = skills
            .filter(skill =>
                Number(skill.current_level) <
                Number(skill.required_level)
            )
            .map(skill => ({
                skill_id: skill.skill_id,
                skill_name: skill.skill_name,
                current_level: skill.current_level,
                required_level: skill.required_level,
                skill_gap:
                    Number(skill.required_level) -
                    Number(skill.current_level)
            }))
            // Prioritize largest skill gaps
            .sort((a, b) => b.skill_gap - a.skill_gap);

        // Generate learning roadmap
        const roadmap = improvementSkills.map((skill, index) => ({
            step: index + 1,
            skill_id: skill.skill_id,
            skill_name: skill.skill_name,
            current_level: skill.current_level,
            required_level: skill.required_level,
            skill_gap: skill.skill_gap,
            status: "Needs Improvement"
        }));

        return res.status(200).json({
            success: true,
            career_id: assessment.career_id,
            career_name: assessment.career_name,
            total_steps: roadmap.length,
            roadmap: roadmap
        });

    } catch (error) {
        console.error("Roadmap error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to generate roadmap."
        });
    }
});

module.exports = router;
