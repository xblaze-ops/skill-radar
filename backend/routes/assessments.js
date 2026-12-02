
const express = require("express");
const { Career, Assessment } = require("../models");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

// SUBMIT STUDENT ASSESSMENT
router.post("/", verifyToken, async (req, res) => {
    try {
        const { career_id, results, test_summary } = req.body;

        const user_id = req.user.user_id;

        // Validate input
        if (
            career_id === undefined ||
            !Array.isArray(results) ||
            results.length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Career ID and assessment results are required."
            });
        }

        const careerId = Number(career_id);

        if (!Number.isInteger(careerId) || careerId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid career ID."
            });
        }

        // Validate skill IDs and levels
        const skillIds = results.map(item => Number(item.skill_id));

        const invalidResults = results.some(item => {
            const skillId = Number(item.skill_id);
            const level = Number(item.current_level);

            return (
                !Number.isInteger(skillId) ||
                skillId <= 0 ||
                !Number.isInteger(level) ||
                level < 0 ||
                level > 100
            );
        });

        if (
            invalidResults ||
            new Set(skillIds).size !== skillIds.length
        ) {
            return res.status(400).json({
                success: false,
                message: "Skill IDs must be unique and levels must be between 0 and 100."
            });
        }

        // Find career
        const career = await Career.findOne({
            career_id: careerId
        });

        if (!career) {
            return res.status(404).json({
                success: false,
                message: "Career not found."
            });
        }

        const requiredSkills = career.skills || [];

        if (requiredSkills.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No required skills configured for this career."
            });
        }

        // Build required skill map
        const requiredMap = new Map(
            requiredSkills.map(skill => [
                Number(skill.skill_id),
                Number(skill.required_level)
            ])
        );

        // Check submitted skills
        const invalidSkill = results.some(
            item => !requiredMap.has(Number(item.skill_id))
        );

        if (
            invalidSkill ||
            skillIds.length !== requiredSkills.length
        ) {
            return res.status(400).json({
                success: false,
                message: "Submit exactly the skills required for the selected career."
            });
        }

        // Prepare assessment results
        const assessmentResults = results.map(item => {
            const skillId = Number(item.skill_id);

            const skill = requiredSkills.find(
                item => Number(item.skill_id) === skillId
            );

            return {
                skill_id: skillId,
                skill_name: skill.skill_name,
                current_level: Number(item.current_level),
                required_level: Number(skill.required_level)
            };
        });

        // Validate optional objective-test summary
        let savedTestSummary;
        if (test_summary !== undefined) {
            const questionCount = Number(test_summary.question_count);
            const correctAnswers = Number(test_summary.correct_answers);
            const scorePercent = Number(test_summary.score_percent);
            const timeTaken = Number(test_summary.time_taken_seconds);

            if (
                !Number.isInteger(questionCount) || questionCount < 1 ||
                !Number.isInteger(correctAnswers) || correctAnswers < 0 || correctAnswers > questionCount ||
                !Number.isInteger(scorePercent) || scorePercent < 0 || scorePercent > 100 ||
                !Number.isInteger(timeTaken) || timeTaken < 0
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid objective test summary."
                });
            }

            savedTestSummary = {
                question_count: questionCount,
                correct_answers: correctAnswers,
                score_percent: scorePercent,
                time_taken_seconds: timeTaken,
                auto_submitted: Boolean(test_summary.auto_submitted)
            };
        }

        // Save assessment
        const assessment = await Assessment.create({
            user_id: user_id,
            career_id: careerId,
            career_name: career.career_name,
            results: assessmentResults,
            ...(savedTestSummary ? { test_summary: savedTestSummary } : {})
        });

        // Calculate summary
        const totalSkills = assessmentResults.length;

        const strongSkills = assessmentResults.filter(
            item => item.current_level >= item.required_level
        ).length;

        const skillGaps = totalSkills - strongSkills;

        return res.status(201).json({
            success: true,
            message: "Assessment saved successfully!",
            assessment_id: assessment._id,
            total_skills: totalSkills,
            strong_skills: strongSkills,
            skills_to_improve: skillGaps
        });

    } catch (error) {
        console.error("Assessment error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to save assessment."
        });
    }
});


// GET LOGGED-IN STUDENT'S ASSESSMENTS
router.get("/my", verifyToken, async (req, res) => {
    try {
        const assessments = await Assessment.find({
            user_id: req.user.user_id
        }).sort({
            createdAt: -1
        });

        return res.status(200).json({
            success: true,
            total: assessments.length,
            assessments: assessments
        });

    } catch (error) {
        console.error("Assessment history error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch assessment history."
        });
    }
});

module.exports = router;
