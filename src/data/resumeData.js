/**
 * Resume Data Configuration
 * 
 * This file contains all resume information organized by sections.
 * Each section has:
 * - id: Unique identifier for the section
 * - title: Display title
 * - icon: Emoji or icon character
 * - color: Theme color for the section (hex)
 * - position: 3D world position [x, y, z] for the building
 * - content: Section-specific content structure
 * 
 * To add new information, simply modify the relevant section's content array.
 * To add a new section, follow the existing structure pattern.
 */

export const resumeData = {
  // Personal information for header/about
  personal: {
    name: "Your Name",
    title: "Full Stack Developer",
    tagline: "Building the future, one line of code at a time",
    avatar: "/avatar.png", // Add your avatar image to public folder
    social: {
      github: "https://github.com/yourusername",
      linkedin: "https://linkedin.com/in/yourusername",
      twitter: "https://twitter.com/yourusername",
      email: "your.email@example.com",
      website: "https://yourwebsite.com"
    }
  },

  // Resume sections - each becomes a building in the 3D world
  sections: [
    {
      id: "about",
      title: "About Me",
      icon: "👤",
      color: "#39ff14",
      position: [0, 0, -20],
      buildingType: "tower",
      content: {
        summary: "Passionate developer with expertise in building modern web applications. I love creating interactive experiences and solving complex problems with elegant solutions.",
        highlights: [
          "5+ years of professional development experience",
          "Passionate about clean code and best practices",
          "Love working with cutting-edge technologies",
          "Strong believer in continuous learning"
        ],
        interests: ["Game Development", "3D Graphics", "Open Source", "Teaching"]
      }
    },
    {
      id: "skills",
      title: "Technical Skills",
      icon: "⚡",
      color: "#00ffff",
      position: [25, 0, -10],
      buildingType: "cube",
      content: {
        categories: [
          {
            name: "Frontend",
            skills: [
              { name: "React", level: 95 },
              { name: "TypeScript", level: 90 },
              { name: "Three.js", level: 85 },
              { name: "Tailwind CSS", level: 90 },
              { name: "Next.js", level: 88 }
            ]
          },
          {
            name: "Backend",
            skills: [
              { name: "Node.js", level: 90 },
              { name: "Python", level: 85 },
              { name: "PostgreSQL", level: 80 },
              { name: "MongoDB", level: 85 },
              { name: "GraphQL", level: 75 }
            ]
          },
          {
            name: "Tools & DevOps",
            skills: [
              { name: "Git", level: 95 },
              { name: "Docker", level: 80 },
              { name: "AWS", level: 75 },
              { name: "CI/CD", level: 85 },
              { name: "Linux", level: 80 }
            ]
          }
        ]
      }
    },
    {
      id: "experience",
      title: "Work Experience",
      icon: "💼",
      color: "#ff6600",
      position: [25, 0, 15],
      buildingType: "skyscraper",
      content: {
        jobs: [
          {
            company: "Tech Company Inc.",
            role: "Senior Full Stack Developer",
            period: "2022 - Present",
            location: "San Francisco, CA",
            description: "Leading development of flagship product used by millions of users worldwide.",
            achievements: [
              "Architected and implemented microservices handling 1M+ daily requests",
              "Reduced page load times by 60% through performance optimization",
              "Mentored team of 5 junior developers",
              "Introduced automated testing, increasing code coverage to 90%"
            ],
            technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"]
          },
          {
            company: "Startup Studio",
            role: "Full Stack Developer",
            period: "2020 - 2022",
            location: "Remote",
            description: "Built multiple MVPs for early-stage startups from concept to launch.",
            achievements: [
              "Delivered 8 successful MVPs, 3 of which secured Series A funding",
              "Created reusable component library reducing development time by 40%",
              "Implemented real-time collaboration features using WebSockets"
            ],
            technologies: ["Vue.js", "Python", "MongoDB", "Firebase"]
          },
          {
            company: "Digital Agency",
            role: "Junior Developer",
            period: "2018 - 2020",
            location: "New York, NY",
            description: "Developed responsive websites and web applications for various clients.",
            achievements: [
              "Built 20+ client websites using modern web technologies",
              "Collaborated with design team to implement pixel-perfect UIs",
              "Introduced Git workflow improving team collaboration"
            ],
            technologies: ["JavaScript", "HTML/CSS", "WordPress", "PHP"]
          }
        ]
      }
    },
    {
      id: "education",
      title: "Education",
      icon: "🎓",
      color: "#9d00ff",
      position: [0, 0, 25],
      buildingType: "dome",
      content: {
        degrees: [
          {
            institution: "University of Technology",
            degree: "Bachelor of Science in Computer Science",
            period: "2014 - 2018",
            location: "Boston, MA",
            gpa: "3.8/4.0",
            highlights: [
              "Graduated with Honors",
              "Dean's List - All Semesters",
              "Senior Thesis: 'Real-time 3D Rendering in Web Browsers'"
            ],
            coursework: [
              "Data Structures & Algorithms",
              "Computer Graphics",
              "Machine Learning",
              "Distributed Systems"
            ]
          }
        ],
        certifications: [
          {
            name: "AWS Solutions Architect",
            issuer: "Amazon Web Services",
            year: "2023"
          },
          {
            name: "Professional Scrum Master I",
            issuer: "Scrum.org",
            year: "2022"
          }
        ]
      }
    },
    {
      id: "projects",
      title: "Projects",
      icon: "🚀",
      color: "#ff00ff",
      position: [-25, 0, 15],
      buildingType: "pyramid",
      content: {
        featured: [
          {
            name: "3D Portfolio Game",
            description: "An interactive 3D resume experience where visitors drive a car through a virtual world to explore career information.",
            image: "/projects/portfolio-game.png",
            technologies: ["React", "Three.js", "Rapier Physics"],
            links: {
              live: "https://yourportfolio.com",
              github: "https://github.com/yourusername/portfolio"
            },
            highlights: [
              "Custom physics-based car controller",
              "Responsive touch controls for mobile",
              "Voxel-style retro aesthetics"
            ]
          },
          {
            name: "Real-time Collaboration Tool",
            description: "A web-based tool for real-time document collaboration with presence awareness and conflict resolution.",
            image: "/projects/collab-tool.png",
            technologies: ["Next.js", "WebSocket", "CRDT", "PostgreSQL"],
            links: {
              live: "https://collabtool.example.com",
              github: "https://github.com/yourusername/collab"
            },
            highlights: [
              "Real-time syncing with <100ms latency",
              "Supports 100+ concurrent users per document",
              "Offline-first architecture"
            ]
          },
          {
            name: "AI Code Assistant",
            description: "A VS Code extension that provides intelligent code suggestions using machine learning.",
            image: "/projects/code-assistant.png",
            technologies: ["TypeScript", "Python", "TensorFlow", "VS Code API"],
            links: {
              github: "https://github.com/yourusername/ai-assistant"
            },
            highlights: [
              "10,000+ active users",
              "Context-aware suggestions",
              "Supports 15 programming languages"
            ]
          }
        ],
        other: [
          { name: "Open Source Contributions", count: "50+ PRs merged" },
          { name: "npm Packages", count: "5 published packages" },
          { name: "Hackathon Wins", count: "3 first place finishes" }
        ]
      }
    },
    {
      id: "certifications",
      title: "Certifications",
      icon: "📜",
      color: "#ffff00",
      position: [-25, 0, -10],
      buildingType: "monument",
      content: {
        certs: [
          {
            name: "AWS Solutions Architect - Professional",
            issuer: "Amazon Web Services",
            date: "2023",
            credentialId: "ABC123XYZ",
            description: "Advanced certification for designing distributed systems on AWS",
            verifyUrl: "https://aws.amazon.com/verification"
          },
          {
            name: "Google Cloud Professional Developer",
            issuer: "Google Cloud",
            date: "2023",
            credentialId: "GCP-DEV-456",
            description: "Certification for building scalable applications on Google Cloud",
            verifyUrl: "https://cloud.google.com/certification"
          },
          {
            name: "MongoDB Certified Developer",
            issuer: "MongoDB Inc.",
            date: "2022",
            credentialId: "MONGO-789",
            description: "Expertise in MongoDB database design and development",
            verifyUrl: "https://university.mongodb.com"
          },
          {
            name: "Professional Scrum Master I (PSM I)",
            issuer: "Scrum.org",
            date: "2022",
            credentialId: "PSM-101",
            description: "Agile methodology and Scrum framework certification",
            verifyUrl: "https://scrum.org/certificates"
          }
        ]
      }
    },
    {
      id: "achievements",
      title: "Achievements",
      icon: "🏆",
      color: "#ffd700",
      position: [-15, 0, -25],
      buildingType: "trophy",
      content: {
        awards: [
          {
            title: "Developer of the Year",
            organization: "Tech Company Inc.",
            year: "2023",
            description: "Recognized for outstanding contributions to the engineering team"
          },
          {
            title: "Hackathon Grand Prize",
            organization: "Global Code Jam",
            year: "2022",
            description: "First place among 500+ teams for innovative AI solution"
          },
          {
            title: "Open Source Contributor Award",
            organization: "React Community",
            year: "2022",
            description: "Recognized for significant contributions to React ecosystem"
          }
        ],
        stats: [
          { label: "GitHub Stars", value: "5,000+" },
          { label: "NPM Downloads", value: "1M+" },
          { label: "Stack Overflow Rep", value: "25,000" },
          { label: "Conference Talks", value: "10+" }
        ]
      }
    },
    {
      id: "contact",
      title: "Contact",
      icon: "📬",
      color: "#00ff88",
      position: [15, 0, -25],
      buildingType: "mailbox",
      content: {
        message: "I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology!",
        methods: [
          {
            type: "email",
            label: "Email",
            value: "your.email@example.com",
            icon: "📧",
            link: "mailto:your.email@example.com"
          },
          {
            type: "linkedin",
            label: "LinkedIn",
            value: "/in/yourusername",
            icon: "💼",
            link: "https://linkedin.com/in/yourusername"
          },
          {
            type: "github",
            label: "GitHub",
            value: "@yourusername",
            icon: "🐙",
            link: "https://github.com/yourusername"
          },
          {
            type: "twitter",
            label: "Twitter",
            value: "@yourusername",
            icon: "🐦",
            link: "https://twitter.com/yourusername"
          }
        ],
        availability: {
          status: "open",
          message: "Currently available for freelance projects and full-time opportunities",
          timezone: "PST (UTC-8)"
        }
      }
    }
  ]
}

// World configuration for buildings and decorations
export const worldConfig = {
  groundSize: 150,
  groundColor: "#1a1a2e",
  roadColor: "#333344",
  roadWidth: 8,
  
  // Decoration positions for trees, lights, etc.
  decorations: [
    { type: 'lamp', position: [10, 0, 0] },
    { type: 'lamp', position: [-10, 0, 0] },
    { type: 'lamp', position: [10, 0, -15] },
    { type: 'lamp', position: [-10, 0, -15] },
    { type: 'lamp', position: [10, 0, 15] },
    { type: 'lamp', position: [-10, 0, 15] },
    { type: 'tree', position: [35, 0, 0] },
    { type: 'tree', position: [-35, 0, 0] },
    { type: 'tree', position: [35, 0, 25] },
    { type: 'tree', position: [-35, 0, 25] },
    { type: 'tree', position: [35, 0, -25] },
    { type: 'tree', position: [-35, 0, -25] },
  ],
  
  // Road paths connecting buildings
  roads: [
    { from: [0, 0], to: [0, -20] },     // To About
    { from: [0, 0], to: [25, 0] },       // East
    { from: [25, 0], to: [25, -10] },    // To Skills
    { from: [25, 0], to: [25, 15] },     // To Experience
    { from: [0, 0], to: [-25, 0] },      // West
    { from: [-25, 0], to: [-25, -10] },  // To Certifications
    { from: [-25, 0], to: [-25, 15] },   // To Projects
    { from: [0, 0], to: [0, 25] },       // To Education
    { from: [0, -20], to: [15, -25] },   // To Contact
    { from: [0, -20], to: [-15, -25] },  // To Achievements
  ]
}

// Helper to get section by id
export const getSectionById = (id) => {
  return resumeData.sections.find(section => section.id === id)
}

// Helper to get all section positions for minimap
export const getSectionPositions = () => {
  return resumeData.sections.map(section => ({
    id: section.id,
    title: section.title,
    icon: section.icon,
    color: section.color,
    position: section.position
  }))
}

export default resumeData

