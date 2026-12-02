
const express = require("express");
const { Career } = require("../models");

const router = express.Router();

/*
|--------------------------------------------------------------------------
| GET ALL CAREERS
|--------------------------------------------------------------------------
| Endpoint: GET /api/careers
*/
router.get("/", async (req, res) => {
    try {
        const careers = await Career.find().sort({
            career_id: 1
        });

        return res.status(200).json({
            success: true,
            total: careers.length,
            careers: careers
        });

    } catch (error) {
        console.error("Career fetch error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch careers."
        });
    }
});


/*
|--------------------------------------------------------------------------
| GET CAREER DETAILS AND REQUIRED SKILLS
|--------------------------------------------------------------------------
| Endpoint: GET /api/careers/:id
*/
router.get("/:id", async (req, res) => {
    try {
        const careerId = Number(req.params.id);

        // Validate career ID
        if (!Number.isInteger(careerId) || careerId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid career ID."
            });
        }

        // Find career in MongoDB
        const career = await Career.findOne({
            career_id: careerId
        });

        // Check whether career exists
        if (!career) {
            return res.status(404).json({
                success: false,
                message: "Career not found."
            });
        }

        // Get skills stored inside the career document
        const skills = career.skills || [];

        return res.status(200).json({
            success: true,
            career: career,
            skills: skills
        });

    } catch (error) {
        console.error("Career details error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch career details."
        });
    }
});


module.exports = router;
