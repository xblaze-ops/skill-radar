
document.addEventListener("DOMContentLoaded", async () => {
    if (!api.requireLogin()) return;

    const list = document.getElementById("roadmapList");

    if (!list) return;

    // Safely escape text before inserting it into HTML.
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    }

    list.innerHTML = `
        <div class="roadmap-empty">
            <p>Generating your personalized learning roadmap...</p>
        </div>
    `;

    try {
        const data = await api.request("/roadmap");
        const items = data.roadmap || [];

        const careerText = document.getElementById("roadmapCareer");

        if (careerText) {
            careerText.textContent =
                `Your recommended learning path for ${data.career_name || "your selected career"}, ordered by the largest skill gaps.`;
        }

        // NO SKILL GAPS
        if (!items.length) {
            list.innerHTML = `
                <div class="roadmap-empty">
                    <h3>You're on the right track! 🎉</h3>
                    <p>
                        No skill gaps were found in your latest assessment.
                        Keep practising and retake your assessment to measure
                        your progress.
                    </p>
                </div>
            `;
            return;
        }

        // ROADMAP STEPS
        const roadmapHTML = items.map((item, index) => {
            const skillName = String(item.skill_name || "Skill");
            const current = Math.max(
                0,
                Math.min(100, Number(item.current_level) || 0)
            );
            const required = Math.max(
                0,
                Math.min(100, Number(item.required_level) || 0)
            );
            const gap = Math.max(
                0,
                Number(item.skill_gap) || (required - current)
            );

            const searchSkill = encodeURIComponent(skillName);

            const status = escapeHTML(
                item.status || "Needs Improvement"
            );

            const progress = required > 0
                ? Math.min(100, Math.round(current / required * 100))
                : 0;

            return `
                <article class="roadmap-item">

                    <div class="roadmap-marker">
                        ${index + 1}
                    </div>

                    <div class="roadmap-content">

                        <h3>Improve ${escapeHTML(skillName)}</h3>

                        <p>
                            Focus on developing this skill to improve
                            your readiness for your selected career.
                        </p>

                        <div class="roadmap-metrics">

                            <div class="roadmap-metric">
                                <span>Current level</span>
                                <strong>${current}%</strong>
                            </div>

                            <div class="roadmap-metric">
                                <span>Target level</span>
                                <strong>${required}%</strong>
                            </div>

                            <div class="roadmap-metric">
                                <span>Skill gap</span>
                                <strong>${gap} points</strong>
                            </div>

                        </div>

                        <div class="roadmap-gap-bar">
                            <div
                                class="roadmap-gap-fill"
                                style="width:${progress}%"
                            ></div>
                        </div>

                        <span class="roadmap-status">
                            ${status}
                        </span>

                        <p>
                            <strong>Suggested action:</strong>
                            Study the fundamentals of
                            ${escapeHTML(skillName)}, practise with
                            exercises, and build a small practical project
                            that demonstrates what you have learned.
                        </p>

                        <p>
                            <strong>Explore learning resources:</strong>
                        </p>

                        <div class="roadmap-resources">

                            <a
                                class="resource-link"
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://www.youtube.com/results?search_query=${searchSkill}+tutorial"
                            >
                                Video tutorials ↗
                            </a>

                            <a
                                class="resource-link"
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://www.coursera.org/search?query=${searchSkill}"
                            >
                                Online courses ↗
                            </a>

                            <a
                                class="resource-link"
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://www.google.com/search?q=${searchSkill}+practice+projects"
                            >
                                Practice projects ↗
                            </a>

                            <a
                                class="resource-link"
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://www.google.com/search?q=${searchSkill}+books"
                            >
                                Books ↗
                            </a>

                        </div>

                    </div>

                </article>
            `;
        }).join("");

        // FINAL STEP
        const finalStep = `
            <article class="roadmap-item final-roadmap-item">

                <div class="roadmap-marker">
                    ${items.length + 1}
                </div>

                <div class="roadmap-content">

                    <h3>Build Practical Projects</h3>

                    <p>
                        Apply the skills you have developed in practical
                        projects. Create something that demonstrates your
                        abilities and helps strengthen your portfolio.
                    </p>

                    <p>
                        <strong>Final action:</strong>
                        Retake your SkillRadar assessment to measure
                        your improvement and identify your next learning goals.
                    </p>

                    <div class="roadmap-resources">
                        <a href="assessment.html" class="resource-link">
                            Retake Assessment →
                        </a>

                        <a href="dashboard.html" class="resource-link">
                            View Dashboard →
                        </a>
                    </div>

                </div>

            </article>
        `;

        list.innerHTML = roadmapHTML + finalStep;

    } catch (error) {
        console.error("Roadmap error:", error);

        list.innerHTML = `
            <div class="roadmap-empty">
                <h3>Unable to load your roadmap</h3>
                <p>${escapeHTML(error.message || "Please try again later.")}</p>
            </div>
        `;
    }
});
