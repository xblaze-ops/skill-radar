const careers = [
    {
        id: "data-analyst",
        name: "Data Analyst",
        icon: "📊",
        description: "Analyze data and discover meaningful business insights.",
        skills: [
            { name: "Python", required: 80 },
            { name: "SQL", required: 80 },
            { name: "Excel", required: 80 },
            { name: "Statistics", required: 75 },
            { name: "Power BI", required: 75 },
            { name: "Data Visualization", required: 80 }
        ]
    },

    {
        id: "full-stack",
        name: "Full Stack Developer",
        icon: "💻",
        description: "Build complete web applications using frontend and backend technologies.",
        skills: [
            { name: "HTML", required: 90 },
            { name: "CSS", required: 85 },
            { name: "JavaScript", required: 90 },
            { name: "React", required: 75 },
            { name: "Node.js", required: 75 },
            { name: "Database", required: 70 }
        ]
    },

    {
        id: "data-scientist",
        name: "Data Scientist",
        icon: "🤖",
        description: "Use programming and statistics to extract insights from data.",
        skills: [
            { name: "Python", required: 90 },
            { name: "Statistics", required: 90 },
            { name: "Machine Learning", required: 85 },
            { name: "SQL", required: 75 },
            { name: "Data Visualization", required: 75 },
            { name: "Mathematics", required: 80 }
        ]
    },

    {
        id: "ui-ux",
        name: "UI/UX Designer",
        icon: "🎨",
        description: "Design intuitive and attractive digital experiences.",
        skills: [
            { name: "Figma", required: 90 },
            { name: "Wireframing", required: 85 },
            { name: "Prototyping", required: 80 },
            { name: "Typography", required: 75 },
            { name: "Color Theory", required: 75 },
            { name: "User Research", required: 80 }
        ]
    },

    {
        id: "cybersecurity",
        name: "Cybersecurity Analyst",
        icon: "🔐",
        description: "Protect systems and networks from digital threats.",
        skills: [
            { name: "Networking", required: 85 },
            { name: "Linux", required: 80 },
            { name: "Python", required: 70 },
            { name: "Security Fundamentals", required: 90 },
            { name: "Cryptography", required: 75 },
            { name: "Risk Analysis", required: 75 }
        ]
    }
];

const getCareer = (id) => careers.find(career => career.id === id);

const getSelectedCareer = () => {
    const id = localStorage.getItem("selectedCareer");
    return getCareer(id) || careers[0];
};