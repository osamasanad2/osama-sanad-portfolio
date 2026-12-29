const profileConfig = {
    githubUrl: "https://github.com/osamasanad2",
    githubLabel: "osamasanad2",
    linkedinUrl: "https://www.linkedin.com/in/osama-sanad-29702136b/?skipRedirect=true",
    linkedinLabel: "Osama Sanad",
    heroSkills: [
        "Full-Stack Development",
        "Web & Mobile Applications",
        "Computer Science",
        "AI & Cybersecurity Interests",
        "Engineering Design"
    ],
    skillCategories: [
        {
            title: "Programming Languages",
            description: "Languages I use in coursework and projects, with experience that varies by language.",
            skills: [
                { name: "JavaScript", level: "project" },
                { name: "Python", level: "project" },
                { name: "Dart", level: "project" },
                { name: "Java", level: "foundational" },
                { name: "Object-Oriented Programming", level: "foundational" },
                { name: "Problem Solving", level: "working" },
                { name: "Git & GitHub", level: "project" }
            ]
        },
        {
            title: "Web Development",
            description: "Frontend and backend technologies I am learning and applying across web projects.",
            skills: [
                { name: "HTML & CSS", level: "project" },
                { name: "React", level: "working" },
                { name: "Angular", level: "working" },
                { name: "Node.js", level: "working" },
                { name: "Express.js", level: "working" },
                { name: "Django", level: "working" },
                { name: "Laravel", level: "working" },
                { name: "Tailwind CSS", level: "working" }
            ]
        },
        {
            title: "Mobile Development",
            description: "Mobile application development through Flutter projects and continued exploration of native and cross-platform tools.",
            skills: [
                { name: "Flutter", level: "project" },
                { name: "Dart", level: "project" },
                { name: "Android Development", level: "project" },
                { name: "React Native", level: "working" },
                { name: "Cross-Platform App Development", level: "working" }
            ]
        },
        {
            title: "Networking & Cybersecurity",
            description: "Foundational knowledge developed through computer science studies and hands-on practice with networking tools.",
            skills: [
                { name: "Computer Networking", level: "foundational" },
                { name: "Networking Fundamentals", level: "foundational" },
                { name: "Cisco Packet Tracer", level: "foundational" },
                { name: "Cybersecurity Fundamentals", level: "foundational" },
                { name: "Network Security Concepts", level: "foundational" },
                { name: "Linux", level: "foundational" },
                { name: "Linux Terminal", level: "foundational" }
            ]
        },
        {
            title: "Artificial Intelligence",
            description: "An emerging area of study, focused on understanding AI fundamentals and how AI can support useful software.",
            skills: [
                { name: "Artificial Intelligence Fundamentals", level: "foundational" },
                { name: "Machine Learning Fundamentals", level: "foundational" },
                { name: "AI Technologies", level: "foundational" },
                { name: "Intelligent Software Applications", level: "foundational" },
                { name: "AI-Powered Application Development", level: "foundational" }
            ]
        },
        {
            title: "Engineering & Technical Design",
            description: "A practical design background that brings spatial thinking and visual communication to technical work.",
            skills: [
                { name: "Revit", level: "project" },
                { name: "AutoCAD", level: "project" },
                { name: "Lumion", level: "project" },
                { name: "3D Visualization", level: "project" },
                { name: "Architectural Visualization", level: "project" },
                { name: "Technical Design", level: "project" }
            ]
        },
        {
            title: "Creative & Professional",
            description: "Design, collaboration, and problem-solving skills developed through creative and software projects.",
            skills: [
                { name: "UI/UX Design", level: "project" },
                { name: "Graphic Design", level: "project" },
                { name: "Digital Product Design", level: "working" }
            ]
        }
    ],
    learningGoals: [
        "Software Engineering",
        "Software Design Principles",
        "Software Architecture",
        "Design Patterns",
        "Software Testing",
        "Requirements Analysis",
        "Agile Methodologies",
        "Big Data",
        "Machine Learning",
        "AI Security",
        "Adversarial Machine Learning",
        "Privacy-Preserving Machine Learning",
        "Large Language Model Security",
        "Intelligent Cyber Defense"
    ],
    programmingHighlights: [
        {
            icon: "fas fa-laptop-code",
            title: "Computer Science Student",
            text: "Building a strong foundation through academic study and practical software projects."
        },
        {
            icon: "fas fa-code-branch",
            title: "Engineering Mindset",
            text: "Approaching problems by understanding the need, exploring options, and improving through iteration."
        },
        {
            icon: "fas fa-drafting-compass",
            title: "Technology Meets Design",
            text: "Combining software development with an established interest in architecture and visual communication."
        },
        {
            icon: "fas fa-shield-halved",
            title: "AI & Cybersecurity",
            text: "A long-term academic interest in how intelligent systems can strengthen security—and how AI systems can be protected."
        }
    ],
    experience: [
        {
            title: "Independent Software Projects",
            description: "Hands-on development across web and mobile applications, including a personal portfolio, a Python gallery-data utility, and application projects linked below.",
            type: "Project-based"
        },
        {
            title: "Engineering & Visual Design",
            description: "Practical work and portfolio experience in architectural design, technical drawings, interior visualization, and graphic design.",
            type: "Design practice"
        },
        {
            title: "Sanad Tech",
            description: "Founder of an initiative bringing together technology, engineering, and design. The Sanad Tech Platform project is included in the portfolio.",
            type: "Technology initiative"
        }
    ],
    interests: [
        "Software Engineering",
        "Web Applications",
        "Mobile Application Development",
        "Artificial Intelligence",
        "Quantum Computing",
        "AI for Cybersecurity",
        "Cybersecurity for AI Systems",
        "Intelligent Cyber Defense",
        "AI and Cybersecurity Research",
        "Computer Networking",
        "Cybersecurity",
        "Engineering Technology"
    ],
    programmingProjects: [
        {
            name: "Sanad Arc",
            category: "web",
            image: (typeof window !== "undefined" && window.SANAD_ARC_VILLA_IMAGE) || "",
            overview: "An AI-supported BIM (Building Information Modeling) program in active development, bringing architecture, structure, and engineering disciplines together in one project model. The villa in this image was modeled inside Sanad Arc itself.",
            problem: "Engineering tools are fragmented across separate programs; Sanad Arc explores one unified, manual-first BIM workspace where AI proposes commands and a deterministic core executes them.",
            features: [
                "2D plan editor and interactive 3D view of the same building model (levels, grids, walls, floors, columns, beams, openings)",
                "Deterministic Rust core compiled to WebAssembly; every edit runs through a single Command Bus with undo/redo",
                "English-first interface with an Arabic RTL locale, local project save, and an official project website"
            ],
            contribution: "Founder and lead developer; designed the product vision and architecture, and direct its development milestone by milestone. It is a work in progress, not a finished product.",
            stack: ["Rust", "WebAssembly", "React", "TypeScript", "Three.js"],
            repoUrl: "https://github.com/osamasanad2/sanad-arc",
            liveUrl: "https://osamasanad2.github.io/sanad-arc/",
            siteUrl: "https://osamasanad2.github.io/sanad-arc-site/"
        },
        {
            name: "Sanad Academy",
            category: "web",
            image: "project-previews/sanad-academy.webp?v=20261225v",
            overview: "An Arabic-first programming-learning platform designed to support Arabic-speaking learners and a global audience. Instruction is in Arabic while technical terminology remains in English.",
            problem: "Provide structured learning paths across programming and technology, from computer science fundamentals and algorithms to AI, cybersecurity, computing, and mathematics.",
            features: [
                "88 courses and 1,958 lessons across 17 fields, from programming fundamentals to AI and cybersecurity",
                "Interactive in-browser code editors, gated unit quizzes, final exams, and printable certificates",
                "Bilingual Arabic/English RTL/LTR interface with Django 5 & OpenAPI backend architecture"
            ],
            contribution: "Founder and full-stack developer; architected the bilingual Next.js platform, course curriculum, interactive editors, and Django backend API.",
            stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Django", "PostgreSQL"],
            repoUrl: "https://github.com/osamasanad2/sanad-academy",
            liveUrl: "https://osamasanad2.github.io/sanad-academy/ar/"
        },
        {
            name: "Sanad Tech Platform",
            category: "web",
            image: "project-previews/sanad-tech.webp?v=20261225v",
            overview: "A bilingual website for Sanad Tech, presenting technology, engineering, and design services.",
            problem: "Provides a central online presence for the platform and a way to explore its services and creative work.",
            features: [
                "Interactive portfolio gallery",
                "Service detail views",
                "WhatsApp integration"
            ],
            contribution: "Designed and built the bilingual responsive website, GSAP scroll animations, interactive portfolio modal, and WhatsApp contact integration.",
            stack: ["HTML", "CSS", "JavaScript", "GSAP"],
            repoUrl: "https://github.com/osamasanad2/SanadTech_platform",
            liveUrl: "https://osamasanad2.github.io/SanadTech_platform/"
        },
        {
            name: "Personal Portfolio Website",
            category: "web",
            image: "project-previews/portfolio.webp?v=20261225v",
            overview: "A personal website bringing together software projects, professional direction, and a visual design portfolio.",
            problem: "Technical work and engineering design need a clear, accessible place to be presented together.",
            features: [
                "Filterable gallery for visual work",
                "Responsive layouts",
                "Light and dark themes"
            ],
            contribution: "Designed and built the portfolio, including its interactive gallery and content presentation.",
            stack: ["HTML", "CSS", "JavaScript", "Python"],
            repoUrl: "https://github.com/osamasanad2/osama-sanad-portfolio",
            liveUrl: "https://osamasanad2.github.io/osama-sanad-portfolio/"
        },
        {
            name: "SanadLingo",
            category: "mobile",
            image: "project-previews/sanad-lingo.webp?v=20261225t",
            overview: "A gamified Flutter app for learning programming through bite-sized lessons, interactive coding challenges, and progress-based rewards.",
            problem: "Makes programming fundamentals approachable through short interactive missions, instant feedback, and a clear learning path.",
            features: [
                "16 beginner programming tracks (112 lessons and 704 questions)",
                "Interactive question formats: multiple choice, fill-in-the-blank, true/false, and output prediction",
                "Unit checkpoints, XP and crown-based progression, and English/Arabic UI"
            ],
            contribution: "Designed and developed the Flutter application, course structure, and interactive learning flow.",
            stack: ["Flutter", "Dart", "BLoC", "GoRouter", "Freezed", "Firebase"],
            repoUrl: "https://github.com/osamasanad2/sanad-lingo",
            liveUrl: ""
        },
        {
            name: "Ibrahim Islamic App",
            category: "mobile",
            image: "project-previews/ibrahim-islamic.webp?v=20261225r",
            overview: "A Flutter application project bringing together Quran, prayer, spiritual, and community tools.",
            problem: "Offers a range of everyday Islamic resources within one mobile experience.",
            features: [
                "Prayer times, Quran reading, audio, and tafsir",
                "Azkar, tasbeeh, duas, and qibla tools",
                "Additional tools including zakat calculation and a Hijri calendar"
            ],
            contribution: "Developed the Flutter application architecture, Quran and prayer-times modules, AI assistant integration, and offline-first local storage.",
            stack: ["Flutter", "Dart", "Firebase", "Google Maps", "Gemini AI", "Hive", "Riverpod"],
            repoUrl: "https://github.com/osamasanad2/ibrahim_islamic_app",
            liveUrl: ""
        },
        {
            name: "Sanad Islamic App",
            category: "mobile",
            image: "project-previews/sanad-islamic.webp",
            overview: "An Android application project centered on daily Islamic practices and prayer information.",
            problem: "Brings commonly used daily worship features together in one mobile application.",
            features: [
                "Morning and evening adhkar, daily wird, and tasbeeh",
                "Prayer times and adhan notifications",
                "Duas and reminders"
            ],
            contribution: "Built the Flutter mobile interface, daily worship dashboard, prayer times view, and interactive adhkar and tasbeeh modules.",
            stack: ["Kotlin", "Android Jetpack", "MVVM", "Room"],
            repoUrl: "https://github.com/osamasanad2/Sanad_islamic_app",
            liveUrl: ""
        },
        {
            name: "Gallery Data Generator",
            category: "automation",
            overview: "A Python utility that scans project folders and generates the JavaScript data used by the portfolio gallery.",
            problem: "Manually maintaining a gallery catalog becomes repetitive as images, videos, and documents are added.",
            features: [
                "Scans gallery asset folders",
                "Generates data for images, videos, and documents"
            ],
            contribution: "Created the Python utility that builds the gallery data file.",
            stack: ["Python", "Automation", "JavaScript"],
            repoUrl: "",
            liveUrl: ""
        }
    ]
};
