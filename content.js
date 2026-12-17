/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO DATA (content.js)
 * ============================================================================
 * Permanent portfolio content loaded directly by the published website.
 * ============================================================================
 */

window.DEFAULT_PORTFOLIO_DATA = {
  theme: {
    navy: "#14213D",
    gold: "#D4A017",
    softGold: "#E8C76A",
    cream: "#F8F4E9",
    card: "#FFFFFF",
    text: "#14213D"
  },

  sections: [
    {
      id: "home",
      type: "hero",
      navLabel: "Home",
      title: "Home",
      subtitle: "",
      visible: true
    },
    {
      id: "about",
      type: "about",
      navLabel: "About",
      title: "About Me",
      subtitle: "Academic foundation, technical curiosity, and career direction.",
      visible: true
    },
    {
      id: "education",
      type: "education",
      navLabel: "Education",
      title: "Education",
      subtitle: "Undergraduate studies in Artificial Intelligence and Data Science.",
      visible: true
    },
    {
      id: "skills",
      type: "skills",
      navLabel: "Skills",
      title: "Technical Skills",
      subtitle: "Languages, web technologies, AI & data concepts, and development tools.",
      visible: true
    },
    {
      id: "projects",
      type: "projects",
      navLabel: "Projects",
      title: "Projects",
      subtitle: "Applied software and AI-assisted systems.",
      visible: true
    },
    {
      id: "certifications",
      type: "certifications",
      navLabel: "Certifications",
      title: "Certifications",
      subtitle: "Completed courses in generative AI, large language models, responsible AI, and cloud computing.",
      visible: true
    },
    {
      id: "internships",
      type: "internships",
      navLabel: "Internships",
      title: "Internships",
      subtitle: "Industry training and practical internship engagements.",
      visible: true
    },
    {
      id: "experience",
      type: "experience",
      navLabel: "Experience",
      title: "Experience",
      subtitle: "Professional roles and engineering experience.",
      visible: false
    },
    {
      id: "achievements",
      type: "achievements",
      navLabel: "Achievements",
      title: "Achievements",
      subtitle: "Awards, competitions, hackathons, and academic honors.",
      visible: false
    },
    {
      id: "workshops",
      type: "workshops",
      navLabel: "Workshops",
      title: "Workshops & Events",
      subtitle: "Technical seminars, hackathons, conferences, and training programs.",
      visible: true
    },
    {
      id: "research",
      type: "research",
      navLabel: "Research",
      title: "Research & Publications",
      subtitle: "Research interests, papers, technical articles, and academic inquiries.",
      visible: false
    },
    {
      id: "coding-profiles",
      type: "codingProfiles",
      navLabel: "Coding Profiles",
      title: "Coding Profiles",
      subtitle: "Developer platforms and programming practice links.",
      visible: true
    },
    {
      id: "resume",
      type: "resume",
      navLabel: "Resume",
      title: "Resume",
      subtitle: "Download my curriculum vitae or update the PDF file.",
      visible: true
    },
    {
      id: "contact",
      type: "contact",
      navLabel: "Contact",
      title: "Contact",
      subtitle: "Connect for Internship, Collaborative Projects and Software Roles",
      visible: true
    }
  ],

  hero: {
    name: "Swetha.S",
    title: "Aspiring Software Developer | AI & Data Science Student",
    degree: "B.Tech Artificial Intelligence and Data Science",
    college: "VSB Engineering College",
    location: "Karur, Tamil Nadu, India",
    intro:
      "I am an Artificial Intelligence and Data Science student focused on software development, machine learning, and data-driven problem solving. I enjoy building structured, practical applications and continuously expanding my engineering skills.",
    photo: "assets/aistudio/SWETHA_PHOTO_0803178b.jpeg",
    photoAlt: "Profile photograph of Swetha.S,B.Tech- Artificial Intelligence and Data Science student",
    ctaProjects: "View My Projects",
    ctaResume: "Download Resume",
    ctaContact: "Contact Me",
    linkedinUrl: "https://www.linkedin.com/in/swetha-sivakumar-271b2336b",
    githubUrl: "https://github.com/swetha795"
  },

  about: {
    paragraphs: [
      "About Me\n\nHello! \nI'm Swetha.S, a B.Tech Artificial Intelligence and Data Science student at VSB Engineering College, Karur.\n\nI am an enthusiastic learner with a strong interest in technology, software development, Artificial Intelligence and Machine Learning. I enjoy exploring new technologies, developing practical solutions and turning ideas into meaningful projects.\n\nI have hands-on experience working with Python, Java, SQL, HTML and CSS. I am also interested in data analytics and building intelligent applications that solve real-world problems.\n\nThrough academic projects and continuous learning, I aim to strengthen my technical knowledge, improve my problem-solving skills and gain practical industry experience.\n\nI believe in continuous learning, creativity and growing through new challenges. My goal is to become a skilled software developer and contribute to innovative technology solutions.\n\nMy Highlights\n\n🎓 Education\nB.Tech – Artificial Intelligence and Data Science\n\n💻 Interests\nAI, Machine Learning & Software Development\n\n🚀 Career Goal\nBuilding innovative and meaningful technology solutions."
    ],
    interests: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Analytics",
      "Web Development",
      "Software Development",
      "Programming",
      "Emerging Technologies"
    ],
    careerGoal:
      "To begin my career as a Software Developer or AI & Data Science engineer where I can build dependable, well-structured applications, collaborate with thoughtful engineering teams, and keep learning modern technologies."
  },

  education: [
    {
      id: "edu-1",
      degree: "B.Tech – Artificial Intelligence and Data Science",
      institution: "VSB Engineering College",
      location: "Salem, Tamil Nadu, India",
      years: "",
      description:
        "Undergraduate degree program covering artificial intelligence, machine learning, data analytics, database management systems, algorithms, and software development.",
      achievements: []
    }
  ],

  skillCategories: [
    {
      id: "cat-lang",
      name: "Programming Languages",
      skills: ["Python", "Java", "SQL"]
    },
    {
      id: "cat-web",
      name: "Web Technologies",
      skills: ["HTML", "CSS", "JavaScript"]
    },
    {
      id: "cat-ai",
      name: "AI and Data Science",
      skills: ["Artificial Intelligence", "Machine Learning", "Data Analytics"]
    },
    {
      id: "cat-tools",
      name: "Tools",
      skills: ["Git", "GitHub", "Visual Studio Code"]
    }
  ],

  projects: [
    {
      id: "proj-1",
      title: "Institutional User Behaviour and Risk Analytics System",
      description:
        "An AI-assisted institutional security analytics platform designed to monitor user activities, identify unusual behaviour and help administrators investigate potential security risks.",
      features: [
        "Admin Dashboard",
        "User Management",
        "Activity Monitoring",
        "Behaviour Anomaly Detection",
        "Risk Scanner",
        "Security Alerts",
        "Incident Investigation",
        "Risk Simulator",
        "Reports and Forensics"
      ],
      technologies: [
        "Python",
        "Streamlit",
        "Supabase",
        "PostgreSQL",
        "Isolation Forest"
      ],
      image: "images/projects/risk-analytics.jpg",
      imageAlt: "Institutional User Behaviour and Risk Analytics System",
      githubUrl: "https://institutional-risk-radar-195492930656.asia-east1.run.app",
      liveUrl: "https://institutional-risk-radar-195492930656.asia-east1.run.app",
      featured: true
    },
    {
      id: "proj-mxov3nz3-l6gs",
      title: "Hire Vision-AI",
      description:
        "HireVision AI is an AI-powered mock interview platform designed to help students and job seekers improve their interview preparation. It provides an interactive interview practice experience by integrating Artificial Intelligence to support interview preparation, build confidence and enhance communication skills. The platform aims to make interview practice more accessible and effective.",
      features: [
        "AI-powered mock interview practice",
        "Interactive interview preparation",
        "AI-assisted interview question generation",
        "Personalized interview practice experience",
        "Interview preparation for career development",
        "User-friendly interface"
      ],
      technologies: [
        "Artificial Intelligence",
        "AI Integration",
        "Full-Stack Development",
        "Cloud-Based Application Development"
      ],
      image: "assets/hire-vision-ai.png",
      imageAlt: "Hire Vision-AI",
      githubUrl: "https://github.com/swetha795/swethaHireVision-AI",
      liveUrl: "https://swetha-hire-vision-ai-one.vercel.app/login",
      featured: true
    }
  ],

  certifications: [
    {
      id: "cert-4",
      name: "Cloud Computing",
      organization: "NPTEL",
      date: "OCTOBER-2026",
      credentialUrl: "https://drive.google.com/file/d/1Gw3j6kUL5O2JnNc6WjORxsHiORLy-Msq/view?usp=drive_link",
      fileUrl: "",
      fileName: ""
    }
  ],

  internships: {
    emptyMessage: "No internships added yet. Check back for future updates.",
    items: [
      {
        id: "internships-mxpn2urx-6ff4",
        title: "National Internship Program",
        organization: "Pega Worldwide India Private Limited",
        category: "Internship",
        date: "4 Weeks",
        startDate: "4th August 2026",
        endDate: "3rd September 2026",
        description:
          "Successfully completed the National Internship Program sponsored by Pegasystems Worldwide India Pvt. Ltd., in collaboration with SmartBridge and SkillWall. Completed 60 hours of industry-integrated learning with hands-on exposure to workflow automation, low-code technologies, and real-world project implementation. Gained practical knowledge of Pega technologies and their applications in business process automation.",
        responsibilities: [
          "Completed 60 hours of industry-integrated internship training.",
          "Learned Pega platform fundamentals and low-code development concepts.",
          "Explored workflow automation and business process management.",
          "Gained hands-on exposure to real-world project implementation.",
          "Understood the practical applications of Pega technologies."
        ],
        technologies: [
          "Pega Platform",
          "Low-Code Development",
          "Workflow Automation",
          "Business Process Automation"
        ],
        link: "",
        image: "assets/national-internship.png"
      },
      {
        id: "internships-mxpn8prs-49pt",
        title: "Internship 6.0",
        organization: "Infosys",
        category: "Internship",
        date: "10 Weeks",
        startDate: "15th September 2025",
        endDate: "25th November 2025",
        description:
          "Completed the Infosys Internship 6.0 (B3), working on an AI-Based Image Analysis Tool for Smile & Age Prediction. Gained practical exposure to AI-based image analysis concepts and completed the mandatory internship assignment.",
        responsibilities: [
          "Participated in the Infosys internship program.",
          "Worked on an AI-based image analysis assignment.",
          "Explored smile detection and age prediction concepts.",
          "Studied image-based analysis techniques.",
          "Completed the mandatory internship assignment."
        ],
        technologies: [
          "Python",
          "OpenCV",
          "Machine Learning or Deep Learning."
        ],
        link: "",
        image: "assets/internship-6-0.png"
      }
    ]
  },

  experience: {
    emptyMessage: "No experience added yet. Check back for future updates.",
    items: []
  },

  achievements: {
    emptyMessage:
      "No achievements added yet. Use content.js to add awards, competition placements, hackathons, or academic recognitions.",
    items: []
  },

  workshops: {
    emptyMessage:
      "No workshops or events added yet. Add technical workshops, seminars, hackathons, conferences, or training programs when available.",
    items: [
      {
        id: "workshops-mxpnog4p-gvlf",
        title: "Data Science",
        organization: "Top Engineers",
        category: "Workshop",
        date: "09.08.2025",
        startDate: "",
        endDate: "",
        description:
          "Successfully participated in a Data Science Workshop conducted by Top Engineers India at IIT Madras Research Park, Chennai. Gained exposure to fundamental concepts of Data Science, data analysis techniques, and real-world applications. This workshop provided an opportunity to enhance technical knowledge and understand the practical importance of data-driven decision-making.",
        responsibilities: [],
        technologies: [],
        link: "",
        image: "assets/top-engineers-data-science-workshop.png"
      }
    ]
  },

  research: {
    emptyMessage:
      "No research papers or publications added yet. Add research interests, technical articles, or academic publications here.",
    items: []
  },

  codingProfiles: [
    {
      id: "cp-github",
      platform: "GitHub",
      username: "S.SWETHA",
      url: "https://github.com/swetha795",
      description: "Repositories, project source code, and version history."
    },
    {
      id: "cp-leetcode",
      platform: "LeetCode",
      username: "S.SWETHA",
      url: "https://leetcode.com/u/Swetha_8456/",
      description: "Algorithms, data structures, and problem-solving practice."
    }
  ],

  resume: {
    filePath: "assets/Swetha_Resume.pdf",
    customDataUrl: "",
    customFileName: "Swetha_Resume.pdf",
    buttonLabel: "Download Resume",
    summary:
      "Download a PDF copy of my resume containing my academic background, technical skills, project details, and certifications.",
    instructions:
      "Resume PDF stored permanently in public/assets/Swetha_Resume.pdf."
  },

  contact: {
    email: "swethasivakumar233@gmail.com",
    linkedin: "https://www.linkedin.com/in/swetha-sivakumar-271b2336b/",
    github: "https://github.com/swetha795",
    location: "Salem, Tamil Nadu, India",
    emailjs: {
      serviceId: "service_jhc4uxu",
      templateId: "template_sptqsdl",
      publicKey: "wwiO_GKvus9zKyYZD"
    },
    formNotice:
      "Thank you for visiting my portfolio! I'm always excited to connect with new people, explore opportunities, and collaborate on innovative ideas. Whether you have a project in mind, an opportunity to share, or simply want to say hello, I'd love to hear from you. Let's connect and create something meaningful together!"
  },

  footer: {
    brandName: "Swetha",
    tagline: "B.Tech Artificial Intelligence and Data Science · VSB Engineering College",
    copyright: "© 2026 Swetha. Built with HTML5, CSS3, and Vanilla JavaScript."
  }
};
