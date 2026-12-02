
require("dotenv").config();

const connectDB = require("../config/db");
const { Career } = require("../models");

const careers = [
  // ORIGINAL FIVE CAREERS — PRESERVED
  {
    career_id: 1,
    career_name: "Data Analyst",
    icon: "📊",
    description: "Analyze data and discover business insights.",
    skills: [
      ["Python", 80], ["SQL", 80], ["Excel", 80],
      ["Statistics", 75], ["Power BI", 75],
      ["Data Visualization", 80]
    ]
  },
  {
    career_id: 2,
    career_name: "Full Stack Developer",
    icon: "💻",
    description: "Build complete web applications.",
    skills: [
      ["HTML", 90], ["CSS", 85], ["JavaScript", 90],
      ["React", 75], ["Node.js", 75], ["Database", 70]
    ]
  },
  {
    career_id: 3,
    career_name: "Data Scientist",
    icon: "🤖",
    description: "Apply statistics and machine learning to data.",
    skills: [
      ["Python", 90], ["Statistics", 90],
      ["Machine Learning", 85], ["SQL", 75],
      ["Data Visualization", 75], ["Mathematics", 80]
    ]
  },
  {
    career_id: 4,
    career_name: "UI/UX Designer",
    icon: "🎨",
    description: "Design intuitive digital experiences.",
    skills: [
      ["Figma", 90], ["Wireframing", 85],
      ["Prototyping", 80], ["Typography", 75],
      ["Color Theory", 75], ["User Research", 80]
    ]
  },
  {
    career_id: 5,
    career_name: "Cybersecurity Analyst",
    icon: "🔐",
    description: "Protect systems and networks from digital threats.",
    skills: [
      ["Networking", 85], ["Linux", 80],
      ["Python", 70], ["Security Fundamentals", 90],
      ["Cryptography", 75], ["Risk Analysis", 75]
    ]
  },

  // TECHNOLOGY
  {
    career_id: 6,
    career_name: "AI / Machine Learning Engineer",
    icon: "🧠",
    description: "Build intelligent systems, models and AI-powered applications.",
    skills: [
      ["Python", 90], ["Machine Learning", 90],
      ["Deep Learning", 85], ["Mathematics", 85],
      ["Statistics", 80], ["Model Deployment", 80]
    ]
  },
  {
    career_id: 7,
    career_name: "DevOps Engineer",
    icon: "⚙️",
    description: "Automate software delivery and infrastructure.",
    skills: [
      ["Linux", 85], ["Networking", 80],
      ["Docker", 85], ["CI/CD", 90],
      ["Cloud Computing", 80], ["Scripting", 80]
    ]
  },
  {
    career_id: 8,
    career_name: "Graphic Designer",
    icon: "🖌️",
    description: "Create visual identities, layouts and communication design.",
    skills: [
      ["Adobe Photoshop", 85], ["Adobe Illustrator", 85],
      ["Typography", 85], ["Color Theory", 85],
      ["Layout Design", 80], ["Visual Communication", 85]
    ]
  },
  {
    career_id: 9,
    career_name: "Game Developer",
    icon: "🎮",
    description: "Develop interactive games and experiences.",
    skills: [
      ["Programming", 90], ["C#", 85],
      ["Game Engines", 85], ["Mathematics", 80],
      ["3D Graphics", 75], ["Problem Solving", 85]
    ]
  },
  {
    career_id: 10,
    career_name: "QA Engineer",
    icon: "🧪",
    description: "Test software, identify defects and improve quality.",
    skills: [
      ["Software Testing", 90], ["Test Automation", 85],
      ["Programming", 75], ["API Testing", 85],
      ["Bug Tracking", 80], ["Analytical Thinking", 85]
    ]
  },
  {
    career_id: 11,
    career_name: "Cloud Engineer",
    icon: "☁️",
    description: "Build and maintain cloud infrastructure and services.",
    skills: [
      ["Cloud Computing", 90], ["Linux", 80],
      ["Networking", 85], ["Docker", 80],
      ["Security Fundamentals", 80], ["Scripting", 80]
    ]
  },

  // BUSINESS AND MANAGEMENT
  {
    career_id: 12,
    career_name: "Product Manager",
    icon: "📦",
    description: "Guide products from user needs through delivery.",
    skills: [
      ["Product Strategy", 90], ["Market Research", 85],
      ["Communication", 90], ["Project Management", 85],
      ["Data Analysis", 80], ["User Research", 80]
    ]
  },
  {
    career_id: 13,
    career_name: "Business Analyst",
    icon: "📈",
    description: "Translate business needs into insights and requirements.",
    skills: [
      ["Business Analysis", 90], ["SQL", 75],
      ["Excel", 85], ["Data Analysis", 85],
      ["Communication", 90], ["Requirements Gathering", 85]
    ]
  },
  {
    career_id: 14,
    career_name: "Marketing Manager",
    icon: "📣",
    description: "Plan campaigns, positioning and customer growth.",
    skills: [
      ["Digital Marketing", 90], ["Market Research", 85],
      ["Content Strategy", 85], ["SEO", 80],
      ["Data Analysis", 75], ["Communication", 90]
    ]
  },
  {
    career_id: 15,
    career_name: "Human Resources Manager",
    icon: "👥",
    description: "Manage hiring, culture and employee development.",
    skills: [
      ["Recruitment", 90], ["Employee Relations", 90],
      ["HR Management", 90], ["Communication", 90],
      ["Conflict Resolution", 85], ["Labor Laws", 80]
    ]
  },
  {
    career_id: 16,
    career_name: "Project Manager",
    icon: "📋",
    description: "Coordinate people, scope, timelines and delivery.",
    skills: [
      ["Project Management", 90], ["Risk Management", 85],
      ["Communication", 90], ["Budget Management", 80],
      ["Leadership", 90], ["Planning", 90]
    ]
  },
  {
    career_id: 17,
    career_name: "Sales Manager",
    icon: "🤝",
    description: "Lead sales teams and grow customer relationships.",
    skills: [
      ["Sales Strategy", 90], ["Negotiation", 90],
      ["Communication", 90], ["Customer Relationship Management", 85],
      ["Market Research", 80], ["Leadership", 85]
    ]
  },
  {
    career_id: 18,
    career_name: "Entrepreneur",
    icon: "🚀",
    description: "Build ventures and validate business opportunities.",
    skills: [
      ["Business Planning", 90], ["Financial Management", 85],
      ["Market Research", 85], ["Leadership", 85],
      ["Negotiation", 80], ["Problem Solving", 90]
    ]
  },

  // FINANCE
  {
    career_id: 19,
    career_name: "Financial Analyst",
    icon: "💹",
    description: "Analyze financial performance and forecasts.",
    skills: [
      ["Financial Modeling", 90], ["Excel", 90],
      ["Financial Analysis", 90], ["Accounting", 80],
      ["Statistics", 80], ["Data Visualization", 75]
    ]
  },
  {
    career_id: 20,
    career_name: "Accountant",
    icon: "🧾",
    description: "Manage financial records, reporting and compliance.",
    skills: [
      ["Accounting", 90], ["Financial Reporting", 90],
      ["Taxation", 85], ["Excel", 85],
      ["Auditing", 80], ["Financial Regulations", 85]
    ]
  },
  {
    career_id: 21,
    career_name: "Investment Analyst",
    icon: "📊",
    description: "Research markets, companies and investment opportunities.",
    skills: [
      ["Financial Modeling", 90], ["Valuation", 90],
      ["Financial Analysis", 90], ["Economics", 85],
      ["Statistics", 80], ["Market Research", 85]
    ]
  },

  // ENGINEERING
  {
    career_id: 22,
    career_name: "Mechanical Engineer",
    icon: "⚙️",
    description: "Design and improve mechanical systems and products.",
    skills: [
      ["CAD", 90], ["Thermodynamics", 85],
      ["Mechanics", 90], ["Materials Science", 80],
      ["Manufacturing Processes", 85], ["Mathematics", 85]
    ]
  },
  {
    career_id: 23,
    career_name: "Automotive Engineer",
    icon: "🚗",
    description: "Develop vehicle systems and improve performance.",
    skills: [
      ["Automotive Systems", 90], ["CAD", 85],
      ["Vehicle Dynamics", 85], ["Thermodynamics", 80],
      ["Materials Science", 80], ["Electrical Systems", 75]
    ]
  },
  {
    career_id: 24,
    career_name: "Civil Engineer",
    icon: "🏗️",
    description: "Design and oversee infrastructure and construction.",
    skills: [
      ["Structural Analysis", 90], ["AutoCAD", 85],
      ["Construction Management", 85], ["Surveying", 80],
      ["Geotechnical Engineering", 80], ["Mathematics", 85]
    ]
  },
  {
    career_id: 25,
    career_name: "Electrical Engineer",
    icon: "⚡",
    description: "Design electrical systems, circuits and power solutions.",
    skills: [
      ["Circuit Design", 90], ["Electrical Systems", 90],
      ["Electronics", 85], ["Control Systems", 85],
      ["Power Systems", 85], ["Mathematics", 85]
    ]
  },
  {
    career_id: 26,
    career_name: "Aerospace Engineer",
    icon: "✈️",
    description: "Develop aircraft, spacecraft and engineering systems.",
    skills: [
      ["Aerodynamics", 90], ["Fluid Mechanics", 85],
      ["Structural Analysis", 85], ["CAD", 80],
      ["Propulsion Systems", 85], ["Mathematics", 90]
    ]
  },
  {
    career_id: 27,
    career_name: "Production Engineer",
    icon: "🏭",
    description: "Improve manufacturing processes and production efficiency.",
    skills: [
      ["Manufacturing Processes", 90], ["Quality Control", 90],
      ["Production Planning", 85], ["Lean Manufacturing", 85],
      ["Process Optimization", 85], ["Industrial Safety", 80]
    ]
  },

  // HEALTHCARE
  {
    career_id: 28,
    career_name: "Doctor / Physician",
    icon: "🩺",
    description: "Diagnose illnesses and provide medical care.",
    skills: [
      ["Clinical Knowledge", 95], ["Patient Assessment", 90],
      ["Medical Diagnosis", 90], ["Anatomy", 90],
      ["Pharmacology", 85], ["Medical Ethics", 90]
    ]
  },
  {
    career_id: 29,
    career_name: "Registered Nurse",
    icon: "🏥",
    description: "Provide patient care and support clinical teams.",
    skills: [
      ["Patient Care", 95], ["Clinical Assessment", 90],
      ["Medication Administration", 90], ["Anatomy", 85],
      ["Infection Control", 90], ["Communication", 90]
    ]
  },
  {
    career_id: 30,
    career_name: "Pharmacist",
    icon: "💊",
    description: "Dispense medicines and support safe medication use.",
    skills: [
      ["Pharmacology", 95], ["Drug Interactions", 90],
      ["Pharmaceutical Chemistry", 85], ["Patient Counseling", 90],
      ["Medication Safety", 95], ["Medical Ethics", 85]
    ]
  },
  {
    career_id: 31,
    career_name: "Physiotherapist",
    icon: "🦴",
    description: "Help patients restore movement and physical function.",
    skills: [
      ["Human Anatomy", 90], ["Exercise Therapy", 90],
      ["Rehabilitation", 90], ["Patient Assessment", 85],
      ["Biomechanics", 85], ["Communication", 85]
    ]
  },
  {
    career_id: 32,
    career_name: "Psychologist",
    icon: "🧠",
    description: "Study behavior and support psychological assessment and care.",
    skills: [
      ["Psychological Assessment", 90], ["Clinical Psychology", 90],
      ["Research Methods", 85], ["Counseling", 90],
      ["Ethical Practice", 95], ["Human Development", 85]
    ]
  },

  // EDUCATION
  {
    career_id: 33,
    career_name: "Teacher",
    icon: "📚",
    description: "Educate students and support their learning.",
    skills: [
      ["Lesson Planning", 90], ["Classroom Management", 90],
      ["Subject Knowledge", 95], ["Assessment Design", 85],
      ["Communication", 90], ["Educational Psychology", 80]
    ]
  },
  {
    career_id: 34,
    career_name: "Lecturer / Professor",
    icon: "🎓",
    description: "Teach higher education and contribute to research.",
    skills: [
      ["Subject Expertise", 95], ["Academic Research", 90],
      ["Lecture Delivery", 90], ["Curriculum Development", 85],
      ["Academic Writing", 85], ["Communication", 90]
    ]
  },
  {
    career_id: 35,
    career_name: "Instructional Designer",
    icon: "📝",
    description: "Create effective learning experiences and materials.",
    skills: [
      ["Instructional Design", 95], ["Learning Theory", 85],
      ["Curriculum Development", 85], ["E-Learning Tools", 90],
      ["Assessment Design", 85], ["Content Development", 85]
    ]
  },

  // LEGAL
  {
    career_id: 36,
    career_name: "Lawyer",
    icon: "⚖️",
    description: "Provide legal advice and represent clients.",
    skills: [
      ["Legal Research", 95], ["Legal Writing", 90],
      ["Case Analysis", 90], ["Contract Law", 85],
      ["Negotiation", 85], ["Court Procedures", 85]
    ]
  },
  {
    career_id: 37,
    career_name: "Compliance Officer",
    icon: "📑",
    description: "Ensure organizations follow laws and regulations.",
    skills: [
      ["Regulatory Compliance", 95], ["Risk Analysis", 90],
      ["Auditing", 85], ["Legal Research", 85],
      ["Policy Development", 90], ["Documentation", 85]
    ]
  },

  // ARCHITECTURE
  {
    career_id: 38,
    career_name: "Architect",
    icon: "🏛️",
    description: "Design functional, safe and attractive buildings.",
    skills: [
      ["Architectural Design", 95], ["AutoCAD", 90],
      ["Building Materials", 85], ["Spatial Planning", 90],
      ["Construction Knowledge", 85], ["Sustainable Design", 80]
    ]
  },
  {
    career_id: 39,
    career_name: "Quantity Surveyor",
    icon: "📐",
    description: "Manage construction costs and project quantities.",
    skills: [
      ["Cost Estimation", 95], ["Quantity Takeoff", 90],
      ["Construction Contracts", 85], ["Budget Management", 90],
      ["Construction Knowledge", 85], ["Excel", 80]
    ]
  },
  {
    career_id: 40,
    career_name: "Interior Designer",
    icon: "🛋️",
    description: "Plan interior spaces, materials and furnishings.",
    skills: [
      ["Interior Space Planning", 90], ["CAD", 85],
      ["Color Theory", 85], ["Lighting Design", 85],
      ["Materials Selection", 85], ["3D Visualization", 80]
    ]
  },

  // OPERATIONS
  {
    career_id: 41,
    career_name: "Supply Chain Analyst",
    icon: "🚚",
    description: "Analyze supply chains, logistics and inventory.",
    skills: [
      ["Supply Chain Management", 90], ["Excel", 85],
      ["Data Analysis", 85], ["Inventory Management", 90],
      ["Logistics", 85], ["Forecasting", 80]
    ]
  },
  {
    career_id: 42,
    career_name: "Operations Manager",
    icon: "🏢",
    description: "Manage business operations and improve efficiency.",
    skills: [
      ["Operations Management", 95], ["Process Optimization", 90],
      ["Leadership", 90], ["Quality Control", 85],
      ["Budget Management", 85], ["Data Analysis", 80]
    ]
  },
  {
    career_id: 43,
    career_name: "Retail Manager",
    icon: "🛍️",
    description: "Manage retail teams, customers and store performance.",
    skills: [
      ["Retail Operations", 90], ["Inventory Management", 85],
      ["Customer Service", 95], ["Sales Strategy", 85],
      ["Staff Management", 85], ["Visual Merchandising", 80]
    ]
  },
  {
    career_id: 44,
    career_name: "Procurement Specialist",
    icon: "📦",
    description: "Source suppliers, negotiate and manage purchasing.",
    skills: [
      ["Procurement Management", 95], ["Supplier Management", 90],
      ["Negotiation", 90], ["Contract Management", 85],
      ["Cost Analysis", 85], ["Supply Chain Management", 85]
    ]
  },

  // HOSPITALITY
  {
    career_id: 45,
    career_name: "Chef",
    icon: "👨‍🍳",
    description: "Prepare food and manage kitchen operations.",
    skills: [
      ["Food Preparation", 95], ["Culinary Techniques", 95],
      ["Food Safety", 95], ["Menu Planning", 85],
      ["Kitchen Management", 85], ["Time Management", 85]
    ]
  },
  {
    career_id: 46,
    career_name: "Hotel Manager",
    icon: "🏨",
    description: "Manage hotel operations and guest experiences.",
    skills: [
      ["Hospitality Management", 95], ["Guest Relations", 90],
      ["Hotel Operations", 90], ["Revenue Management", 85],
      ["Staff Management", 85], ["Customer Service", 95]
    ]
  },

  // MEDIA
  {
    career_id: 47,
    career_name: "Journalist",
    icon: "📰",
    description: "Research, investigate and report news stories.",
    skills: [
      ["News Writing", 95], ["Research", 90],
      ["Fact Checking", 95], ["Interviewing", 90],
      ["Media Ethics", 90], ["Communication", 90]
    ]
  },
  {
    career_id: 48,
    career_name: "Video Editor",
    icon: "🎬",
    description: "Edit video content and create engaging visual stories.",
    skills: [
      ["Video Editing", 95], ["Adobe Premiere Pro", 90],
      ["Storytelling", 85], ["Color Grading", 85],
      ["Audio Editing", 80], ["Motion Graphics", 80]
    ]
  },
  {
    career_id: 49,
    career_name: "Content Writer",
    icon: "✍️",
    description: "Create useful and engaging written content.",
    skills: [
      ["Content Writing", 95], ["Research", 90],
      ["SEO", 85], ["Editing and Proofreading", 90],
      ["Storytelling", 85], ["Communication", 90]
    ]
  },

  // SCIENCE
  {
    career_id: 50,
    career_name: "Environmental Scientist",
    icon: "🌱",
    description: "Study environmental systems and sustainability.",
    skills: [
      ["Environmental Science", 95], ["Ecology", 90],
      ["Research Methods", 85], ["Data Analysis", 85],
      ["Environmental Regulations", 85], ["GIS", 80]
    ]
  },
  {
    career_id: 51,
    career_name: "Research Scientist",
    icon: "🔬",
    description: "Conduct scientific research and analyze findings.",
    skills: [
      ["Research Methods", 95], ["Experimental Design", 90],
      ["Data Analysis", 90], ["Statistics", 90],
      ["Scientific Writing", 90], ["Critical Thinking", 90]
    ]
  },
  {
    career_id: 52,
    career_name: "Biotechnologist",
    icon: "🧬",
    description: "Apply biological science to technology and research.",
    skills: [
      ["Molecular Biology", 95], ["Genetics", 90],
      ["Microbiology", 90], ["Biochemistry", 90],
      ["Laboratory Techniques", 95], ["Research Methods", 85]
    ]
  },

  // SOCIAL SERVICES
  {
    career_id: 53,
    career_name: "Social Worker",
    icon: "❤️",
    description: "Support individuals and communities through advocacy and services.",
    skills: [
      ["Social Work Practice", 95], ["Case Management", 90],
      ["Counseling", 85], ["Community Development", 85],
      ["Ethical Practice", 95], ["Communication", 90]
    ]
  },

  // ADDITIONAL DESIGN AND RESEARCH
  {
    career_id: 54,
    career_name: "UX Researcher",
    icon: "🔎",
    description: "Understand user needs through research and testing.",
    skills: [
      ["User Research", 95], ["Usability Testing", 90],
      ["Interviewing", 90], ["Research Methods", 85],
      ["Data Analysis", 80], ["Prototyping", 75]
    ]
  }
];

async function seedCareers() {
  try {
    await connectDB();

    let nextSkillId = 1;
    const skillIds = new Map();

    for (const career of careers) {
      const skills = career.skills.map(([name, level]) => {
        if (!skillIds.has(name)) {
          skillIds.set(name, nextSkillId++);
        }

        return {
          skill_id: skillIds.get(name),
          skill_name: name,
          category: "Core",
          required_level: level
        };
      });

      await Career.findOneAndUpdate(
        { career_id: career.career_id },
        { ...career, skills },
        { upsert: true, new: true, runValidators: true }
      );
    }

    console.log(`Seeded ${careers.length} SkillRadar careers successfully!`);
    process.exit(0);

  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
}

seedCareers();
