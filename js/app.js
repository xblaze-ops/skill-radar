document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("show");
        });
    }

    // Display popular careers on landing page
    const homeCareers = document.getElementById("homeCareers");

    if (homeCareers && typeof careers !== "undefined") {
        homeCareers.innerHTML = careers.slice(0, 3).map(career => `
            <div class="career-card">
                <div class="career-icon">${career.icon}</div>
                <h3>${career.name}</h3>
                <p>${career.description}</p>

                <div class="skill-tags">
                    ${career.skills.slice(0, 3).map(skill =>
                        `<span class="skill-tag">${skill.name}</span>`
                    ).join("")}
                </div>

                <a href="pages/assessment.html?career=${career.id}"
                   class="btn btn-primary">
                    Analyze Skills →
                </a>
            </div>
        `).join("");
    }

});