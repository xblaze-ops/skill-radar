
document.addEventListener("DOMContentLoaded", async () => {
    if (!api.requireLogin()) return;

    try {
        const data = await api.request("/dashboard");

        if (!data.assessment) {
            alert(data.message || "Complete an assessment first.");
            window.location.href = "careers.html";
            return;
        }

        const skills = data.skills || [];
        const summary = data.summary || {};

        const setText = (id, value) => {
            const el = document.getElementById(id);
            if (el) el.textContent = value;
        };

        const escapeHTML = value =>
            String(value ?? "").replace(/[&<>"']/g, char => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[char]);

        setText("careerName", `Career: ${data.assessment.career_name}`);

        if (data.assessment.test_summary) {
            setText("testScore", `${data.assessment.test_summary.score_percent}%`);
            setText(
                "testScoreDetail",
                `${data.assessment.test_summary.correct_answers}/${data.assessment.test_summary.question_count} correct`
            );
        }

        const rows = skills.map(skill => {
            const current = Math.max(0, Math.min(100, Number(skill.current_level) || 0));
            const required = Math.max(0, Math.min(100, Number(skill.required_level) || 0));

            let category = "Skill Gap";

            if (current >= required) {
                category = "Strong";
            } else if (current >= required * 0.6) {
                category = "Moderate";
            }

            return {
                ...skill,
                current,
                required,
                gap: Math.max(0, required - current),
                category
            };
        });

        const score = rows.length
            ? Math.round(rows.reduce((sum, skill) => {
                return sum + (skill.required > 0
                    ? Math.min(100, skill.current / skill.required * 100)
                    : 0);
            }, 0) / rows.length)
            : 0;

        setText("matchScore", `${score}%`);
        setText("strongCount", rows.filter(s => s.category === "Strong").length);
        setText("gapCount", rows.filter(s => s.gap > 0).length);

        // RADAR CHART
        function renderRadarChart(skillRows) {
            const svgGroup = document.getElementById("radarPoints");
            const message = document.getElementById("radarMessage");
            const legend = document.getElementById("radarSkillLegend");

            if (!svgGroup || !message || !legend) return;

            svgGroup.innerHTML = "";
            legend.innerHTML = "";

            if (!skillRows.length) {
                message.hidden = false;
                message.textContent = "No skill data available yet.";
                return;
            }

            message.hidden = true;

            const centerX = 300;
            const centerY = 300;
            const maxRadius = 260;
            const namespace = "http://www.w3.org/2000/svg";

            skillRows.forEach((skill, index) => {
                const number = index + 1;
                const angle = (-90 + (360 / skillRows.length) * index) * Math.PI / 180;
                const radius = (skill.current / 100) * maxRadius;

                const x = centerX + radius * Math.cos(angle);
                const y = centerY + radius * Math.sin(angle);

                const point = document.createElementNS(namespace, "circle");
                point.setAttribute("cx", x);
                point.setAttribute("cy", y);
                point.setAttribute("r", "14");
                point.setAttribute("class", "radar-point");

                const tooltip = document.createElementNS(namespace, "title");
                tooltip.textContent = `${number}. ${skill.skill_name}: ${skill.current}%`;
                point.appendChild(tooltip);

                const numberText = document.createElementNS(namespace, "text");
                numberText.setAttribute("x", x);
                numberText.setAttribute("y", y + 4);
                numberText.setAttribute("text-anchor", "middle");
                numberText.setAttribute("font-size", "11");
                numberText.setAttribute("font-weight", "bold");
                numberText.setAttribute("fill", "#10232b");
                numberText.setAttribute("pointer-events", "none");
                numberText.textContent = number;

                svgGroup.append(point, numberText);

                const item = document.createElement("div");
                item.className = "radar-legend-item";

                item.innerHTML = `
                    <div class="radar-legend-number">${number}</div>
                    <div class="radar-legend-details">
                        <strong>${escapeHTML(skill.skill_name)}</strong>
                        <span>Current: ${skill.current}% · Target: ${skill.required}%</span>
                    </div>
                `;

                legend.appendChild(item);
            });
        }

        renderRadarChart(rows);

        // SKILL PROGRESS
        const results = document.getElementById("skillResults");

        if (results) {
            results.innerHTML = rows.map(skill => {
                const cls = skill.category === "Strong"
                    ? "strong"
                    : skill.category === "Moderate"
                        ? "moderate"
                        : "weak";

                return `
                    <div class="skill-result">
                        <div class="skill-result-header">
                            <strong>${escapeHTML(skill.skill_name)}</strong>
                            <span>${skill.current}% <small>/ ${skill.required}% target</small></span>
                        </div>

                        <div class="result-bar">
                            <div class="result-bar-fill ${cls}"
                                style="width:${skill.current}%">
                            </div>
                        </div>

                        <span class="badge ${cls}">${skill.category}</span>
                    </div>
                `;
            }).join("");
        }

        // SKILL CATEGORY CARDS
        function displaySkills(elementId, selectedSkills, emptyMessage) {
            const element = document.getElementById(elementId);
            if (!element) return;

            element.innerHTML = selectedSkills.length
                ? selectedSkills.map(skill => `
                    <span class="skill-tag">
                        ${escapeHTML(skill.skill_name)}
                    </span>
                `).join("")
                : `<p class="empty-skill-message">${emptyMessage}</p>`;
        }

        displaySkills(
            "strongSkills",
            rows.filter(s => s.category === "Strong"),
            "No strong skills yet."
        );

        displaySkills(
            "moderateSkills",
            rows.filter(s => s.category === "Moderate"),
            "No moderate skills yet."
        );

        displaySkills(
            "weakSkills",
            rows.filter(s => s.category === "Skill Gap"),
            "All skills meet their target levels!"
        );

        // TOP PRIORITIES
        const priorities = document.getElementById("prioritySkills");

        if (priorities) {
            const topGaps = rows
                .filter(skill => skill.gap > 0)
                .sort((a, b) => b.gap - a.gap)
                .slice(0, 3);

            priorities.innerHTML = topGaps.length
                ? topGaps.map((skill, index) => `
                    <li class="priority-item">
                        <span class="priority-number">${index + 1}</span>
                        <div>
                            <strong>${escapeHTML(skill.skill_name)}</strong>
                            <span>Improve by ${skill.gap} points</span>
                        </div>
                    </li>
                `).join("")
                : "<li class='empty-skill-message'>All skills meet their targets!</li>";
        }

        setText("dashboardWelcome", "Here is your latest skill assessment.");

    } catch (error) {
        console.error("Dashboard error:", error);
        alert(error.message || "Unable to load dashboard.");
    }
});
