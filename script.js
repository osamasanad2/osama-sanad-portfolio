document.addEventListener('DOMContentLoaded', () => {
    initializeNetworkBackground();

    const galleryGrid = document.getElementById('galleryGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const lightbox = document.getElementById('lightbox');
    const lightboxContent = document.getElementById('lightboxContent');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const themeToggle = document.getElementById('themeToggle');
    const profileSkills = document.getElementById('profileSkills');
    const skillCategories = document.getElementById('skillCategories');
    const learningGoals = document.getElementById('learningGoals');
    const programmingHighlights = document.getElementById('programmingHighlights');
    const programmingProjects = document.getElementById('programmingProjects');
    const experienceItems = document.getElementById('experienceItems');
    const professionalInterests = document.getElementById('professionalInterests');
    const githubCard = document.getElementById('githubCard');
    const githubContact = document.getElementById('githubContact');
    const githubContactText = document.getElementById('githubContactText');
    const linkedinContact = document.getElementById('linkedinContact');
    const linkedinContactText = document.getElementById('linkedinContactText');
    const langToggle = document.getElementById('langToggle');

    function initializeNetworkBackground() {
        const canvas = document.getElementById('networkBackground');
        const context = canvas.getContext('2d');

        if (!context) {
            console.error('Unable to initialize the animated network background.');
            return;
        }

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const maxConnectionDistance = 180;
        const codeSamples = [
            { text: 'const app = ready;', language: 'javascript' },
            { text: 'async function build()', language: 'javascript' },
            { text: 'return result;', language: 'javascript' },
            { text: 'items.map(item => item.name)', language: 'javascript' },
            { text: 'def create_app():', language: 'python' },
            { text: 'print("Hello, world")', language: 'python' },
            { text: 'for item in projects:', language: 'python' },
            { text: 'return {"status": "ok"}', language: 'python' },
            { text: '<main class="portfolio">', language: 'html' },
            { text: '<section id="projects">', language: 'html' },
            { text: '<button aria-label="Explore">', language: 'html' },
            { text: '</section>', language: 'html' },
            { text: 'display: grid;', language: 'css' },
            { text: 'gap: 1.25rem;', language: 'css' },
            { text: 'color: var(--primary);', language: 'css' },
            { text: '@media (max-width: 768px)', language: 'css' },
            { text: '0101 0010 1101', language: 'binary' },
            { text: '1010 1100 0101', language: 'binary' },
            { text: '0011 1010 0110', language: 'binary' },
            { text: '1101 0010 1001', language: 'binary' }
        ];
        const mobileCodeSamples = [
            { text: 'const', language: 'javascript' },
            { text: 'return', language: 'javascript' },
            { text: 'async', language: 'javascript' },
            { text: 'def()', language: 'python' },
            { text: 'print', language: 'python' },
            { text: 'for x', language: 'python' },
            { text: '<main>', language: 'html' },
            { text: '</div>', language: 'html' },
            { text: '<form>', language: 'html' },
            { text: 'grid', language: 'css' },
            { text: '@media', language: 'css' },
            { text: 'flex', language: 'css' },
            { text: '010101', language: 'binary' },
            { text: '101010', language: 'binary' }
        ];
        let nodes = [];
        let codeParticles = [];
        let width = 0;
        let height = 0;
        let animationFrame = 0;
        let pointer = null;

        function resizeCanvas() {
            if (animationFrame) {
                window.cancelAnimationFrame(animationFrame);
                animationFrame = 0;
            }

            const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.round(width * pixelRatio);
            canvas.height = Math.round(height * pixelRatio);
            context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

            const nodeCount = Math.min(100, Math.max(24, Math.round((width * height) / 11000)));
            nodes = Array.from({ length: nodeCount }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.22,
                vy: (Math.random() - 0.5) * 0.22
            }));

            const edgeBandWidth = Math.min(280, Math.max(56, width * 0.2));
            const availableSamples = width <= 1000 ? mobileCodeSamples : codeSamples;
            const codeCount = Math.min(28, Math.max(12, Math.round((width * height) / 40000)));
            codeParticles = Array.from({ length: codeCount }, (_, index) => {
                const sample = availableSamples[index % availableSamples.length];
                const size = 10.5 + Math.random() * 2.5;
                const side = index % 2 === 0 ? 'left' : 'right';
                const textWidth = sample.text.length * size * 0.62 + size;
                const edgeStart = side === 'left' ? 0 : width - edgeBandWidth;
                const edgeSpace = Math.max(0, edgeBandWidth - textWidth);

                return {
                    ...sample,
                    x: edgeStart + Math.random() * edgeSpace,
                    y: Math.random() * height,
                    side,
                    textWidth,
                    vx: (Math.random() - 0.5) * 0.12,
                    vy: (Math.random() - 0.5) * 0.12,
                    visibleChars: reducedMotion
                        ? sample.text.length
                        : sample.text.length * (0.45 + Math.random() * 0.5),
                    pauseFrames: 45 + Math.random() * 90,
                    opacity: 0.18 + Math.random() * 0.09,
                    size: 10.5 + Math.random() * 2.5
                };
            });

            drawNetwork();
        }

        function drawNetwork() {
            context.clearRect(0, 0, width, height);
            const accentColor = getComputedStyle(document.body).getPropertyValue('--primary-color').trim();
            const codeColors = document.body.getAttribute('data-theme') === 'dark'
                ? { javascript: '#f0abfc', python: '#5eead4', html: '#fb7185', css: '#c084fc', binary: '#a3e635' }
                : { javascript: '#a21caf', python: '#0f766e', html: '#be123c', css: '#7e22ce', binary: '#4d7c0f' };
            context.fillStyle = accentColor;
            context.strokeStyle = accentColor;
            context.lineWidth = 1.2;

            nodes.forEach((node, index) => {
                if (!reducedMotion) {
                    node.x += node.vx;
                    node.y += node.vy;

                    if (node.x < 0 || node.x > width) node.vx *= -1;
                    if (node.y < 0 || node.y > height) node.vy *= -1;
                }

                for (let otherIndex = index + 1; otherIndex < nodes.length; otherIndex += 1) {
                    const other = nodes[otherIndex];
                    const distance = Math.hypot(node.x - other.x, node.y - other.y);

                    if (distance < maxConnectionDistance) {
                        context.globalAlpha = (1 - distance / maxConnectionDistance) * 0.4 + 0.06;
                        context.beginPath();
                        context.moveTo(node.x, node.y);
                        context.lineTo(other.x, other.y);
                        context.stroke();
                    }
                }

                context.globalAlpha = 0.85;
                context.beginPath();
                context.arc(node.x, node.y, 1.8, 0, Math.PI * 2);
                context.fill();
            });

            codeParticles.forEach((particle) => {
                if (!reducedMotion) {
                    const edgeBandWidth = Math.min(280, Math.max(56, width * 0.2));
                    const minX = particle.side === 'left' ? 0 : width - edgeBandWidth;
                    const maxX = (particle.side === 'left' ? edgeBandWidth : width) - particle.textWidth;
                    particle.x += particle.vx;
                    particle.y += particle.vy;

                    if (particle.x < minX || particle.x > maxX) {
                        particle.x = Math.min(maxX, Math.max(minX, particle.x));
                        particle.vx *= -1;
                    }
                    if (particle.y < -24) particle.y = height + 12;
                    if (particle.y > height + 12) particle.y = -24;

                    if (particle.visibleChars < particle.text.length) {
                        particle.visibleChars = Math.min(particle.text.length, particle.visibleChars + 0.09);
                    } else if (particle.pauseFrames > 0) {
                        particle.pauseFrames -= 1;
                    } else {
                        particle.visibleChars = 0;
                        particle.pauseFrames = 45 + Math.random() * 90;
                    }
                }

                const visibleText = particle.text.slice(0, Math.floor(particle.visibleChars));
                const typing = !reducedMotion && particle.visibleChars < particle.text.length;
                const caret = typing && Math.floor(performance.now() / 450) % 2 === 0 ? '|' : '';
                context.globalAlpha = particle.opacity;
                context.fillStyle = codeColors[particle.language];
                context.font = `500 ${particle.size}px ui-monospace, SFMono-Regular, Consolas, monospace`;
                context.shadowColor = context.fillStyle;
                context.shadowBlur = 3;
                context.fillText(`${visibleText}${caret}`, particle.x, particle.y);
                context.shadowBlur = 0;
            });

            if (pointer) {
                nodes.forEach((node) => {
                    const distance = Math.hypot(node.x - pointer.x, node.y - pointer.y);

                    if (distance < 210) {
                        context.globalAlpha = (1 - distance / 210) * 0.5;
                        context.beginPath();
                        context.moveTo(node.x, node.y);
                        context.lineTo(pointer.x, pointer.y);
                        context.stroke();
                    }
                });

                context.globalAlpha = 0.95;
                context.shadowColor = accentColor;
                context.shadowBlur = 14;
                context.beginPath();
                context.arc(pointer.x, pointer.y, 2.5, 0, Math.PI * 2);
                context.fill();
                context.shadowBlur = 0;
            }

            context.globalAlpha = 1;

            if (!reducedMotion && !document.hidden) {
                animationFrame = window.requestAnimationFrame(drawNetwork);
            }
        }

        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('pointermove', (event) => {
            if (event.pointerType === 'touch') return;

            pointer = { x: event.clientX, y: event.clientY };
            if (reducedMotion) drawNetwork();
        });
        window.addEventListener('pointerleave', () => {
            pointer = null;
            if (reducedMotion) drawNetwork();
        });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && animationFrame) {
                window.cancelAnimationFrame(animationFrame);
                animationFrame = 0;
            } else if (!document.hidden && !reducedMotion && !animationFrame) {
                animationFrame = window.requestAnimationFrame(drawNetwork);
            }
        });

        if (reducedMotion) {
            new MutationObserver(drawNetwork).observe(document.body, {
                attributes: true,
                attributeFilter: ['data-theme']
            });
        }

        resizeCanvas();
    }

    const translations = {
        en: {
            title: "Osama Saleh Sanad | Software Developer",
            keywords: "Osama Saleh Sanad, Software Developer, Computer Science Student, University of the People, Software Engineering, Artificial Intelligence, Cybersecurity, Quantum Computing, AI Security, AI-Driven Cybersecurity, Machine Learning, Intelligent Cyber Defense, Full-Stack Development, Mobile Application Development, Flutter Developer, Web Development, Computer Networking, UI/UX Design",
            locale: "en_US",
            professional_focus: "Professional focus areas",
            brand_home_aria: "Osama Saleh Sanad home",
            meta_description: "Osama Saleh Sanad is a software developer and University of the People computer science student exploring web and mobile applications, AI-driven cybersecurity, and intelligent cyber defense.",
            og_description: "Software developer and University of the People computer science student exploring how artificial intelligence and cybersecurity can strengthen each other.",
            twitter_description: "Connecting software development, artificial intelligence, and cybersecurity through a long-term academic and technical journey.",
            name: "Osama Saleh Sanad",
            profile_title: "Software Engineer | AI & Cybersecurity Interests | Architectural & Graphic Designer",
            summary: "I build software to understand how things work—and how they can work better. As a computer science student, I am developing my software foundations while exploring how artificial intelligence and cybersecurity can shape safer, more capable applications.",
            location: "Giza, Egypt",
            view_cv: "View CV",
            explore_projects: "Explore Projects",
            research_cta: "Explore My Research Direction",
            nav_about: "About",
            nav_skills: "Skills",
            nav_research: "AI & Security",
            nav_sanad: "Sanad Tech",
            nav_projects: "Projects",
            nav_contact: "Contact",
            nav_aria: "Main navigation",
            about_eyebrow: "About",
            about_heading: "A developer shaped by both code and design.",
            about_intro: "I am Osama, a Computer Science student at the University of the People and a software developer building toward a career in software engineering. I explore web and mobile application development while strengthening my foundations in programming and computer systems.",
            about_approach_heading: "How I approach the work",
            about_approach: "I learn by turning concepts into working projects, breaking problems into smaller steps, and refining the result. My background in architectural design and visualization gives me an additional perspective on structure, usability, and communicating ideas clearly.",
            about_ai_interest: "I am especially interested in the intersection of artificial intelligence and cybersecurity: how intelligent methods may help identify threats, and how AI applications themselves can be designed and protected responsibly. These are long-term learning and research interests, not areas in which I claim advanced expertise.",
            research_eyebrow: "Academic & Technical Interest",
            research_heading: "AI and cybersecurity—stronger in conversation.",
            research_intro: "My long-term technical interest is the relationship between artificial intelligence and cybersecurity. I want to build sound foundations in both fields before pursuing deeper study and research.",
            ai_for_security_heading: "AI for Cybersecurity",
            ai_for_security: "Exploring how machine learning and data analysis could support threat and anomaly detection, network intrusion monitoring, malware classification, and security analysis.",
            security_for_ai_heading: "Cybersecurity for AI",
            security_for_ai: "Learning how to secure AI applications and models, including AI security, adversarial machine learning, privacy-preserving approaches, and large language model security.",
            intelligent_defense_heading: "Intelligent Cyber Defense",
            intelligent_defense: "Interested in how intelligent systems, automation, and careful analysis may help security teams identify, understand, and respond to threats.",
            research_note: "These are areas I aim to explore through future coursework and research; they are not claims of advanced practical expertise.",
            skills_eyebrow: "Technical Toolkit",
            skills_heading: "Skills, with context.",
            skills_intro: "A developing toolkit across software, mobile, networks, and design. Labels indicate the level of experience I can currently substantiate—not a claim of mastery.",
            skill_levels_aria: "Skill experience levels",
            roadmap_heading: "Current Learning Roadmap",
            roadmap_intro: "Areas I plan to study more deeply as my computer science education progresses.",
            experience_eyebrow: "Experience",
            experience_heading: "Experience built through practice.",
            experience_intro: "My current experience is represented by independent software projects, academic development, and practical engineering-design work.",
            education_eyebrow: "Education",
            education_heading: "Computer Science, in progress.",
            education_program: "Computer Science",
            education_status: "Undergraduate studies · In progress",
            education_description: "Developing academic foundations in computing while extending my learning through independent projects and technical exploration.",
            academic_eyebrow: "Future Academic Direction",
            academic_heading: "Building toward deeper study.",
            academic_intro: "My long-term ambition is to pursue postgraduate study, potentially at the master’s level, in a field connecting artificial intelligence and cybersecurity. I want to first strengthen my foundations in computer science, machine learning, and security.",
            academic_ai_security: "Artificial Intelligence for Cybersecurity",
            academic_secure_ai: "Cybersecurity for AI Systems",
            academic_intelligent_defense: "Intelligent Cyber Defense",
            academic_research: "AI & Cybersecurity Research",
            academic_note: "This is a future academic goal, not a completed qualification or confirmed program of study.",
            interests_eyebrow: "Areas of Interest",
            interests_heading: "Questions I want to keep exploring.",
            sanad_eyebrow: "Founder · Sanad Tech",
            sanad_description: "Sanad Tech is my initiative bringing together technology, engineering, and design. It reflects my interest in creating a space where software development, digital engineering, emerging technologies, and creative problem-solving can meet.",
            sanad_link: "View the Sanad Tech Platform",
            projects_eyebrow: "Selected Work",
            projects_heading: "Projects that make the learning tangible.",
            projects_intro: "A selection of software and application projects. Each entry separates the project’s purpose and documented scope from details that still need to be added.",
            gallery_filters_aria: "Filter visual portfolio",
            gallery_aria: "Engineering and visual design portfolio",
            contact_eyebrow: "Contact",
            contact_heading: "Have a thoughtful project in mind?",
            contact_description: "I welcome conversations about software development opportunities, AI-related projects, cybersecurity learning and research, engineering technology, and thoughtful product collaboration.",
            contact_button: "Start a Conversation",
            email: "Email",
            footer_tagline: "Building thoughtfully. Learning continuously.",
            close_preview: "Close preview",
            switch_language: "Switch language",
            theme_toggle: "Toggle color theme",
            skill_level_project: "Used in projects",
            skill_level_working: "Working knowledge",
            skill_level_foundational: "Foundational knowledge",
            filter_all: "All",
            filter_decor: "Interior Design",
            filter_facad: "Facades",
            filter_graphic: "Graphic Design",
            filter_plan: "Technical Plans",
            filter_uiux: "UI/UX",
            filter_villa: "Villas",
            github_ready: "GitHub Profile",
            github_missing: "GitHub Profile",
            github_card_title: "Explore my code",
            github_card_description: "Browse repositories and follow the projects behind my ongoing development practice.",
            github_cta: "Visit GitHub",
            github_setup_note: "My GitHub profile is the home for code and project updates.",
            project_repo: "View Repository",
            project_live: "Live Project",
            project_repo_missing: "Repository link not provided",
            project_live_missing: "Live demo not provided",
            stack_label: "Technologies",
            project_overview: "Overview",
            project_problem: "Purpose",
            project_features: "Key Features",
            project_contribution: "My Contribution",
            project_type: "Project",
            empty_state: "No work is available in this section yet.",
            error_state: "Error loading data. Make sure the generate_data.py script has run.",
            content: {}
        },
        ar: {
            title: "أسامة صالح سند | مطور برمجيات",
            keywords: "أسامة صالح سند، مطور برمجيات، طالب علوم حاسوب، جامعة الشعب، هندسة البرمجيات، الذكاء الاصطناعي، الأمن السيبراني، الحوسبة الكمومية، أمن الذكاء الاصطناعي، تعلم الآلة، الدفاع السيبراني الذكي، تطوير الويب، تطوير تطبيقات الهواتف، Flutter، شبكات الحاسوب، تصميم واجهات وتجربة المستخدم",
            locale: "ar_EG",
            professional_focus: "مجالات التركيز المهني",
            brand_home_aria: "الصفحة الرئيسية لأسامة صالح سند",
            meta_description: "أسامة صالح سند مطور برمجيات وطالب علوم حاسوب في جامعة الشعب، يهتم بتطوير تطبيقات الويب والهواتف، والأمن السيبراني المعزز بالذكاء الاصطناعي والدفاع السيبراني الذكي.",
            og_description: "مطور برمجيات وطالب علوم حاسوب في جامعة الشعب، يستكشف سبل التكامل بين الذكاء الاصطناعي والأمن السيبراني.",
            twitter_description: "أجمع بين تطوير البرمجيات والذكاء الاصطناعي والأمن السيبراني ضمن مسار أكاديمي وتقني طويل الأمد.",
            name: "أسامة صالح سند",
            profile_title: "مهندس برمجيات | مهتم بالذكاء الاصطناعي والأمن السيبراني | مصمم معماري وجرافيك",
            summary: "أطوّر البرمجيات لأفهم كيف تعمل وكيف يمكن تحسينها. بصفتي طالب علوم حاسوب، أبني أساسًا متينًا في تطوير البرمجيات، وأستكشف دور الذكاء الاصطناعي والأمن السيبراني في إنشاء تطبيقات أكثر أمانًا وكفاءة.",
            location: "الجيزة، مصر",
            view_cv: "عرض السيرة الذاتية",
            explore_projects: "استكشف مشاريعي",
            research_cta: "تعرّف على اهتماماتي البحثية",
            nav_about: "نبذة عني",
            nav_skills: "المهارات",
            nav_research: "الذكاء الاصطناعي والأمن",
            nav_sanad: "Sanad Tech",
            nav_projects: "المشاريع",
            nav_contact: "تواصل معي",
            nav_aria: "التنقل الرئيسي",
            about_eyebrow: "نبذة عني",
            about_heading: "مطور تصوغ خبرته البرمجة والتصميم معًا.",
            about_intro: "أنا أسامة، طالب علوم حاسوب في جامعة الشعب ومطور برمجيات أعمل على بناء مساري المهني في هندسة البرمجيات. أستكشف تطوير تطبيقات الويب والهواتف، بالتوازي مع تعزيز أساسي في البرمجة وأنظمة الحاسوب.",
            about_approach_heading: "كيف أتعامل مع العمل",
            about_approach: "أتعلم بتحويل المفاهيم إلى مشاريع عملية، وتقسيم المشكلات إلى خطوات أصغر، ثم تحسين النتائج. وتمنحني خلفيتي في التصميم المعماري والتصور البصري منظورًا إضافيًا للبنية وسهولة الاستخدام ووضوح عرض الأفكار.",
            about_ai_interest: "أهتم خصوصًا بالتقاطع بين الذكاء الاصطناعي والأمن السيبراني: كيف يمكن للأساليب الذكية أن تساعد في اكتشاف التهديدات، وكيف نصمم تطبيقات الذكاء الاصطناعي ونحميها بمسؤولية. هذه اهتمامات تعليمية وبحثية طويلة الأمد، وليست ادعاءً بخبرة متقدمة.",
            research_eyebrow: "اهتمامات أكاديمية وتقنية",
            research_heading: "الذكاء الاصطناعي والأمن السيبراني: مجالان يتكاملان.",
            research_intro: "يتمثل اهتمامي التقني طويل الأمد في العلاقة بين الذكاء الاصطناعي والأمن السيبراني. أسعى إلى بناء أساس معرفي راسخ في المجالين قبل التعمق في الدراسة والبحث.",
            ai_for_security_heading: "الذكاء الاصطناعي في الأمن السيبراني",
            ai_for_security: "استكشاف دور تعلم الآلة وتحليل البيانات في دعم اكتشاف التهديدات والشذوذ، ومراقبة اختراق الشبكات، وتصنيف البرمجيات الخبيثة، والتحليل الأمني.",
            security_for_ai_heading: "الأمن السيبراني للذكاء الاصطناعي",
            security_for_ai: "التعلم حول تأمين تطبيقات ونماذج الذكاء الاصطناعي، بما يشمل أمن الذكاء الاصطناعي، وتعلم الآلة التنافسي، وحماية الخصوصية، وأمن النماذج اللغوية الكبيرة.",
            intelligent_defense_heading: "الدفاع السيبراني الذكي",
            intelligent_defense: "أهتم بكيفية مساعدة الأنظمة الذكية والأتمتة والتحليل الدقيق لفرق الأمن على اكتشاف التهديدات وفهمها والاستجابة لها.",
            research_note: "أسعى إلى استكشاف هذه المجالات عبر مقررات وأبحاث مستقبلية؛ ولا أقدمها على أنها خبرة عملية متقدمة.",
            skills_eyebrow: "أدواتي التقنية",
            skills_heading: "مهاراتي في سياقها الصحيح.",
            skills_intro: "مجموعة مهارات نامية في البرمجيات وتطبيقات الهواتف والشبكات والتصميم. توضّح التصنيفات مستوى الخبرة الذي أستطيع إثباته حاليًا، ولا تعني الإتقان.",
            skill_levels_aria: "مستويات الخبرة بالمهارات",
            skill_level_project: "استخدمتها في مشاريع",
            skill_level_working: "معرفة عملية",
            skill_level_foundational: "معرفة أساسية",
            roadmap_heading: "مسار التعلم الحالي",
            roadmap_intro: "مجالات أخطط للتعمق فيها مع تقدمي في دراسة علوم الحاسوب.",
            experience_eyebrow: "الخبرة",
            experience_heading: "خبرة تتشكل بالممارسة.",
            experience_intro: "تتمثل خبرتي الحالية في مشاريع برمجية مستقلة، وتطور أكاديمي، وأعمال عملية في التصميم الهندسي.",
            education_eyebrow: "التعليم",
            education_heading: "علوم الحاسوب — قيد الدراسة.",
            education_program: "علوم الحاسوب",
            education_status: "دراسة جامعية · مستمرة",
            education_description: "أبني أسسًا أكاديمية في الحوسبة وأوسّع تعلمي من خلال المشاريع المستقلة والاستكشاف التقني.",
            academic_eyebrow: "التوجه الأكاديمي المستقبلي",
            academic_heading: "خطوات نحو دراسة أعمق.",
            academic_intro: "أطمح على المدى البعيد إلى متابعة الدراسات العليا، وربما على مستوى الماجستير، في مجال يجمع الذكاء الاصطناعي والأمن السيبراني. وأرغب أولًا في تعزيز أساسي في علوم الحاسوب وتعلم الآلة والأمن.",
            academic_ai_security: "الذكاء الاصطناعي للأمن السيبراني",
            academic_secure_ai: "الأمن السيبراني لأنظمة الذكاء الاصطناعي",
            academic_intelligent_defense: "الدفاع السيبراني الذكي",
            academic_research: "أبحاث الذكاء الاصطناعي والأمن السيبراني",
            academic_note: "هذا هدف أكاديمي مستقبلي، وليس مؤهلًا حاصلًا عليه أو برنامجًا دراسيًا مؤكدًا.",
            interests_eyebrow: "مجالات الاهتمام",
            interests_heading: "أسئلة أواصل استكشافها.",
            sanad_eyebrow: "مؤسس · Sanad Tech",
            sanad_description: "Sanad Tech مبادرة تجمع التقنية والهندسة والتصميم. وتعكس اهتمامي بإنشاء مساحة تلتقي فيها البرمجيات والهندسة الرقمية والتقنيات الناشئة وحل المشكلات بأساليب إبداعية.",
            sanad_link: "استكشف منصة Sanad Tech",
            projects_eyebrow: "أعمال مختارة",
            projects_heading: "مشاريع تحوّل التعلم إلى تطبيق.",
            projects_intro: "مجموعة من مشاريع البرمجيات والتطبيقات. يوضح كل مشروع غايته ونطاقه الموثق، مع تمييز التفاصيل التي لا تزال بحاجة إلى استكمال.",
            gallery_filters_aria: "تصفية معرض الأعمال البصرية",
            gallery_aria: "معرض الهندسة والتصميم البصري",
            filter_all: "الكل",
            filter_decor: "التصميم الداخلي",
            filter_facad: "الواجهات",
            filter_graphic: "التصميم الجرافيكي",
            filter_plan: "المخططات الفنية",
            filter_uiux: "تصميم UI/UX",
            filter_villa: "الفلل",
            contact_eyebrow: "تواصل",
            contact_heading: "هل لديك فكرة مشروع تستحق النقاش؟",
            contact_description: "يسعدني الحديث عن فرص تطوير البرمجيات، ومشاريع الذكاء الاصطناعي، والتعلم والبحث في الأمن السيبراني، والتقنيات الهندسية، والتعاون في بناء منتجات مدروسة.",
            contact_button: "ابدأ محادثة",
            email: "البريد الإلكتروني",
            footer_tagline: "أبني بعناية، وأتعلم باستمرار.",
            close_preview: "إغلاق المعاينة",
            switch_language: "Switch to English",
            theme_toggle: "تبديل السمة اللونية",
            github_ready: "حساب GitHub",
            github_missing: "حساب GitHub",
            github_card_title: "تصفّح شيفرتي",
            github_card_description: "تصفّح المستودعات وتابع المشاريع التي توثق مسيرتي المستمرة في التطوير.",
            github_cta: "زيارة GitHub",
            github_setup_note: "أستخدم حساب GitHub لنشر الشيفرة وتحديثات المشاريع.",
            project_repo: "عرض المستودع",
            project_live: "عرض المشروع",
            project_repo_missing: "لم يُضف رابط المستودع",
            project_live_missing: "لم يُضف رابط للعرض المباشر",
            stack_label: "التقنيات المستخدمة",
            project_overview: "نبذة",
            project_problem: "الهدف",
            project_features: "الميزات الرئيسية",
            project_contribution: "مساهمتي",
            project_type: "مشروع",
            empty_state: "لا توجد أعمال متاحة في هذا القسم حاليًا.",
            error_state: "تعذر تحميل البيانات. تأكد من تشغيل generate_data.py.",
            content: {
                "Full-Stack Development": "تطوير متكامل للواجهات والخلفيات",
                "Web & Mobile Applications": "تطبيقات الويب والهواتف",
                "Computer Science": "علوم الحاسوب",
                "AI & Cybersecurity Interests": "اهتمامات الذكاء الاصطناعي والأمن السيبراني",
                "Engineering Design": "التصميم الهندسي",
                "Programming Languages": "لغات البرمجة",
                "Languages I use in coursework and projects, with experience that varies by language.": "لغات أستخدمها في الدراسة والمشاريع، مع تفاوت مستوى خبرتي في كل منها.",
                "Web Development": "تطوير الويب",
                "Frontend and backend technologies I am learning and applying across web projects.": "تقنيات الواجهات الأمامية والخلفية التي أتعلمها وأطبقها في مشاريع الويب.",
                "Mobile Development": "تطوير تطبيقات الهواتف",
                "Mobile application development through Flutter projects and continued exploration of native and cross-platform tools.": "تطوير تطبيقات الهواتف عبر مشاريع Flutter واستكشاف أدوات التطوير الأصلية ومتعددة المنصات.",
                "Networking & Cybersecurity": "الشبكات والأمن السيبراني",
                "Foundational knowledge developed through computer science studies and hands-on practice with networking tools.": "معرفة تأسيسية أطورها عبر دراسة علوم الحاسوب والتطبيق العملي باستخدام أدوات الشبكات.",
                "Artificial Intelligence": "الذكاء الاصطناعي",
                "An emerging area of study, focused on understanding AI fundamentals and how AI can support useful software.": "مجال أتعلمه، مع التركيز على أساسيات الذكاء الاصطناعي وكيفية توظيفه في برمجيات مفيدة.",
                "Engineering & Technical Design": "التصميم الهندسي والتقني",
                "A practical design background that brings spatial thinking and visual communication to technical work.": "خلفية عملية في التصميم تضيف التفكير المكاني والتواصل البصري إلى العمل التقني.",
                "Creative & Professional": "المهارات الإبداعية والمهنية",
                "Design, collaboration, and problem-solving skills developed through creative and software projects.": "مهارات التصميم والتعاون وحل المشكلات التي طورتها عبر مشاريع إبداعية وبرمجية.",
                "Object-Oriented Programming": "البرمجة كائنية التوجه",
                "Problem Solving": "حل المشكلات",
                "Android Development": "تطوير تطبيقات Android",
                "Cross-Platform App Development": "تطوير التطبيقات متعددة المنصات",
                "UI/UX Design": "تصميم واجهات وتجربة المستخدم",
                "Graphic Design": "التصميم الجرافيكي",
                "Cybersecurity": "الأمن السيبراني",
                "Artificial Intelligence": "الذكاء الاصطناعي",
                "Quantum Computing": "الحوسبة الكمومية",
                "AI Technologies": "تقنيات الذكاء الاصطناعي",
                "Engineering Technology": "التقنيات الهندسية",
                "Git & GitHub": "Git وGitHub",
                "Computer Networking": "شبكات الحاسوب",
                "Networking Fundamentals": "أساسيات الشبكات",
                "Cybersecurity Fundamentals": "أساسيات الأمن السيبراني",
                "Network Security Concepts": "مفاهيم أمن الشبكات",
                "Linux Terminal": "سطر أوامر Linux",
                "Artificial Intelligence Fundamentals": "أساسيات الذكاء الاصطناعي",
                "Machine Learning Fundamentals": "أساسيات تعلم الآلة",
                "Intelligent Software Applications": "التطبيقات البرمجية الذكية",
                "AI-Powered Application Development": "تطوير تطبيقات مدعومة بالذكاء الاصطناعي",
                "3D Visualization": "التصور ثلاثي الأبعاد",
                "Architectural Visualization": "التصور المعماري",
                "Technical Design": "التصميم التقني",
                "Digital Product Design": "تصميم المنتجات الرقمية",
                "Software Engineering": "هندسة البرمجيات",
                "Software Design Principles": "مبادئ تصميم البرمجيات",
                "Software Architecture": "معمارية البرمجيات",
                "Design Patterns": "أنماط التصميم",
                "Software Testing": "اختبار البرمجيات",
                "Requirements Analysis": "تحليل المتطلبات",
                "Agile Methodologies": "منهجيات أجايل",
                "Big Data": "البيانات الضخمة",
                "Machine Learning": "تعلم الآلة",
                "AI Security": "أمن الذكاء الاصطناعي",
                "Adversarial Machine Learning": "تعلم الآلة التنافسي",
                "Privacy-Preserving Machine Learning": "تعلم الآلة المحافظ على الخصوصية",
                "Large Language Model Security": "أمن النماذج اللغوية الكبيرة",
                "Intelligent Cyber Defense": "الدفاع السيبراني الذكي",
                "Computer Science Student": "طالب علوم حاسوب",
                "Building a strong foundation through academic study and practical software projects.": "أبني أساسًا معرفيًا متينًا عبر الدراسة الأكاديمية والمشاريع البرمجية العملية.",
                "Engineering Mindset": "عقلية هندسية",
                "Approaching problems by understanding the need, exploring options, and improving through iteration.": "أتعامل مع المشكلات بفهم الحاجة، واستكشاف الحلول، وتحسين النتائج بصورة متتابعة.",
                "Technology Meets Design": "التقنية تلتقي بالتصميم",
                "Combining software development with an established interest in architecture and visual communication.": "أجمع بين تطوير البرمجيات واهتمامي بالعمارة والتواصل البصري.",
                "AI & Cybersecurity": "الذكاء الاصطناعي والأمن السيبراني",
                "A long-term academic interest in how intelligent systems can strengthen security—and how AI systems can be protected.": "اهتمام أكاديمي طويل الأمد بكيفية تعزيز الأنظمة الذكية للأمن، وكيفية حماية أنظمة الذكاء الاصطناعي.",
                "Independent Software Projects": "مشاريع برمجية مستقلة",
                "Hands-on development across web and mobile applications, including a personal portfolio, a Python gallery-data utility, and application projects linked below.": "تطوير عملي لتطبيقات الويب والهواتف، يشمل معرضًا شخصيًا وأداة Python لبيانات المعرض ومشاريع التطبيقات المعروضة أدناه.",
                "Project-based": "مشاريع تطبيقية",
                "Engineering & Visual Design": "الهندسة والتصميم البصري",
                "Practical work and portfolio experience in architectural design, technical drawings, interior visualization, and graphic design.": "خبرة عملية وأعمال في التصميم المعماري والمخططات الفنية والتصور الداخلي والتصميم الجرافيكي.",
                "Design practice": "ممارسة التصميم",
                "Sanad Tech": "Sanad Tech",
                "Founder of an initiative bringing together technology, engineering, and design. The Sanad Tech Platform project is included in the portfolio.": "مؤسس مبادرة تجمع التقنية والهندسة والتصميم. يتضمن المعرض مشروع منصة Sanad Tech.",
                "Technology initiative": "مبادرة تقنية",
                "Web Applications": "تطبيقات الويب",
                "Mobile Application Development": "تطوير تطبيقات الهواتف",
                "AI for Cybersecurity": "الذكاء الاصطناعي للأمن السيبراني",
                "Cybersecurity for AI Systems": "الأمن السيبراني لأنظمة الذكاء الاصطناعي",
                "AI and Cybersecurity Research": "أبحاث الذكاء الاصطناعي والأمن السيبراني",
                "Personal Portfolio Website": "الموقع الشخصي للأعمال",
                "A personal website bringing together software projects, professional direction, and a visual design portfolio.": "موقع شخصي يجمع المشاريع البرمجية والتوجه المهني ومعرض أعمال التصميم البصري.",
                "Technical work and engineering design need a clear, accessible place to be presented together.": "تحتاج الأعمال التقنية والتصميم الهندسي إلى مساحة واضحة وسهلة الوصول لعرضها معًا.",
                "Filterable gallery for visual work": "معرض قابل للتصفية للأعمال البصرية",
                "Responsive layouts": "تصميمات متجاوبة مع مختلف الشاشات",
                "Light and dark themes": "سمتان فاتحة وداكنة",
                "Designed and built the portfolio, including its interactive gallery and content presentation.": "صممت ونفذت الموقع، بما في ذلك المعرض التفاعلي وطريقة عرض المحتوى.",
                "Gallery Data Generator": "مولّد بيانات المعرض",
                "A Python utility that scans project folders and generates the JavaScript data used by the portfolio gallery.": "أداة Python تفحص مجلدات المشاريع وتنشئ بيانات JavaScript المستخدمة في معرض الموقع.",
                "Manually maintaining a gallery catalog becomes repetitive as images, videos, and documents are added.": "يصبح تحديث قائمة المعرض يدويًا متكررًا عند إضافة الصور ومقاطع الفيديو والمستندات.",
                "Scans gallery asset folders": "تفحص مجلدات ملفات المعرض",
                "Generates data for images, videos, and documents": "تنشئ بيانات الصور ومقاطع الفيديو والمستندات",
                "Created the Python utility that builds the gallery data file.": "أنشأت أداة Python التي تولّد ملف بيانات المعرض.",
                "Sanad Islamic App": "تطبيق سند الإسلامي",
                "An Android application project centered on daily Islamic practices and prayer information.": "مشروع تطبيق Android يركز على العبادات اليومية ومعلومات الصلاة.",
                "Brings commonly used daily worship features together in one mobile application.": "يجمع ميزات شائعة للعبادة اليومية في تطبيق واحد للهواتف.",
                "Morning and evening adhkar, daily wird, and tasbeeh": "أذكار الصباح والمساء والورد اليومي والتسبيح",
                "Prayer times and adhan notifications": "مواقيت الصلاة وتنبيهات الأذان",
                "Duas and reminders": "الأدعية والتذكيرات",
                "Individual responsibilities and implemented modules are to be documented.": "سيُضاف لاحقًا توثيق المسؤوليات الفردية والوحدات المنفذة.",
                "Sanad Tech Platform": "منصة Sanad Tech",
                "A bilingual website for Sanad Tech, presenting technology, engineering, and design services.": "موقع ثنائي اللغة لمنصة Sanad Tech يعرض خدمات التقنية والهندسة والتصميم.",
                "Provides a central online presence for the platform and a way to explore its services and creative work.": "يوفر حضورًا إلكترونيًا موحدًا للمنصة ومساحة لاستكشاف خدماتها وأعمالها الإبداعية.",
                "Interactive portfolio gallery": "معرض أعمال تفاعلي",
                "Service detail views": "صفحات تفصيلية للخدمات",
                "WhatsApp integration": "تكامل مع WhatsApp",
                "Specific design and development responsibilities are to be documented.": "سيُضاف لاحقًا توثيق مسؤوليات التصميم والتطوير المحددة.",
                "Ibrahim Islamic App": "تطبيق إبراهيم الإسلامي",
                "A Flutter application project bringing together Quran, prayer, spiritual, and community tools.": "مشروع تطبيق Flutter يجمع أدوات القرآن والصلاة والعبادات وخدمات المجتمع.",
                "Offers a range of everyday Islamic resources within one mobile experience.": "يوفر مجموعة من الموارد الإسلامية اليومية ضمن تجربة واحدة للهواتف.",
                "Prayer times, Quran reading, audio, and tafsir": "مواقيت الصلاة وقراءة القرآن والاستماع إليه والتفسير",
                "Azkar, tasbeeh, duas, and qibla tools": "الأذكار والتسبيح والأدعية وأدوات القبلة",
                "Additional tools including zakat calculation and a Hijri calendar": "أدوات إضافية تشمل حساب الزكاة والتقويم الهجري",
                "Specific responsibilities and personally implemented features are to be documented.": "سيُضاف لاحقًا توثيق المسؤوليات والميزات التي نُفذت شخصيًا."
            }
        }
    };

    const defaultProfileConfig = {
        githubUrl: "",
        githubLabel: "",
        linkedinUrl: "",
        linkedinLabel: "",
        heroSkills: ["Python", "JavaScript", "HTML", "CSS", "Git", "GitHub"],
        skillCategories: [],
        learningGoals: [],
        programmingHighlights: [],
        experience: [],
        interests: [],
        programmingProjects: []
    };

    const siteConfig = typeof profileConfig !== 'undefined' ? profileConfig : defaultProfileConfig;
    const supportedLanguages = ['en', 'ar'];
    let currentLang = supportedLanguages.includes(localStorage.getItem('language'))
        ? localStorage.getItem('language')
        : 'en';
    let currentFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';

    function getLocalizedText(value) {
        if (typeof value === 'string') {
            return currentLang === 'ar'
                ? (translations.ar.content[value] || value)
                : value;
        }

        if (!value || typeof value !== 'object') {
            return '';
        }

        return value[currentLang] || value.ar || value.en || '';
    }

    function getCategoryName(category) {
        return translations[currentLang][`filter_${category}`] || category;
    }

    function getGalleryTitle(item) {
        const categoryItems = typeof portfolioData === 'undefined'
            ? []
            : portfolioData.filter((entry) => entry.category === item.category);
        const itemNumber = categoryItems.findIndex((entry) => entry.id === item.id) + 1;
        const formattedNumber = String(itemNumber > 0 ? itemNumber : 1).padStart(2, '0');

        return `${getCategoryName(item.category)} — ${formattedNumber}`;
    }

    function getGithubLabel() {
        if (siteConfig.githubLabel) {
            return siteConfig.githubLabel;
        }

        if (siteConfig.githubUrl) {
            return siteConfig.githubUrl.replace(/^https?:\/\//, '').replace(/^www\./, '');
        }

        return 'GitHub';
    }

    function getLinkedinLabel() {
        if (siteConfig.linkedinLabel) {
            return siteConfig.linkedinLabel;
        }

        return 'LinkedIn';
    }

    function renderHeroSkills() {
        if (!profileSkills) {
            return;
        }

        const skills = Array.isArray(siteConfig.heroSkills) ? siteConfig.heroSkills : [];

        profileSkills.innerHTML = skills
            .map((skill) => `<span class="skill-tag">${getLocalizedText(skill)}</span>`)
            .join('');
    }

    function renderSkillCategories() {
        if (!skillCategories) {
            return;
        }

        const categories = Array.isArray(siteConfig.skillCategories) ? siteConfig.skillCategories : [];
        const levelLabels = {
            project: translations[currentLang].skill_level_project,
            working: translations[currentLang].skill_level_working,
            foundational: translations[currentLang].skill_level_foundational
        };

        skillCategories.innerHTML = categories
            .map((category) => `
                <article class="skill-category info-card reveal">
                    <h3>${getLocalizedText(category.title)}</h3>
                    <p>${getLocalizedText(category.description)}</p>
                    <ul class="skill-category-list">
                        ${category.skills.map((skill) => `
                            <li>
                                <span>${getLocalizedText(skill.name)}</span>
                                <span class="skill-level ${skill.level}">${levelLabels[skill.level] || levelLabels.foundational}</span>
                            </li>
                        `).join('')}
                    </ul>
                </article>
            `)
            .join('');
    }

    function renderLearningGoals() {
        if (!learningGoals) {
            return;
        }

        const goals = Array.isArray(siteConfig.learningGoals) ? siteConfig.learningGoals : [];
        learningGoals.innerHTML = goals
            .map((goal) => `<span class="roadmap-tag">${getLocalizedText(goal)}</span>`)
            .join('');
        learningGoals.closest('.learning-goals')?.classList.toggle('hidden', goals.length === 0);
    }

    function renderProgrammingHighlights() {
        if (!programmingHighlights) {
            return;
        }

        const highlights = Array.isArray(siteConfig.programmingHighlights) ? siteConfig.programmingHighlights : [];

        programmingHighlights.innerHTML = highlights
            .map((item) => `
                <article class="highlight-card">
                    <div class="highlight-icon"><i class="${item.icon}"></i></div>
                    <h4>${getLocalizedText(item.title)}</h4>
                    <p>${getLocalizedText(item.text)}</p>
                </article>
            `)
            .join('');
    }

    function renderExperience() {
        if (!experienceItems) {
            return;
        }

        const items = Array.isArray(siteConfig.experience) ? siteConfig.experience : [];
        experienceItems.innerHTML = items
            .map((item) => `
                <article class="info-card experience-card reveal">
                    <span class="project-badge">${getLocalizedText(item.type)}</span>
                    <h3>${getLocalizedText(item.title)}</h3>
                    <p>${getLocalizedText(item.description)}</p>
                </article>
            `)
            .join('');
    }

    function renderInterests() {
        if (!professionalInterests) {
            return;
        }

        const interests = Array.isArray(siteConfig.interests) ? siteConfig.interests : [];
        professionalInterests.innerHTML = interests
            .map((interest) => `<span class="interest-chip">${getLocalizedText(interest)}</span>`)
            .join('');
    }

    function renderProgrammingProjects() {
        if (!programmingProjects) {
            return;
        }

        const projects = Array.isArray(siteConfig.programmingProjects) ? siteConfig.programmingProjects : [];

        programmingProjects.innerHTML = projects
            .map((project) => {
                const stack = Array.isArray(project.stack) ? project.stack : [];
                const repoLink = project.repoUrl
                    ? `<a href="${project.repoUrl}" class="project-link" target="_blank" rel="noopener">${translations[currentLang].project_repo}</a>`
                    : '';
                const liveLink = project.liveUrl
                    ? `<a href="${project.liveUrl}" class="project-link secondary" target="_blank" rel="noopener">${translations[currentLang].project_live}</a>`
                    : '';
                return `
                    <article class="project-card">
                        <div class="project-card-top">
                            <h3>${getLocalizedText(project.name)}</h3>
                            <span class="project-badge">${translations[currentLang].project_type}</span>
                        </div>
                        <div class="project-detail">
                            <h4>${translations[currentLang].project_overview}</h4>
                            <p>${getLocalizedText(project.overview)}</p>
                        </div>
                        <div class="project-detail">
                            <h4>${translations[currentLang].project_problem}</h4>
                            <p>${getLocalizedText(project.problem)}</p>
                        </div>
                        <div class="project-detail">
                            <h4>${translations[currentLang].project_features}</h4>
                            <ul>${project.features.map((feature) => `<li>${getLocalizedText(feature)}</li>`).join('')}</ul>
                        </div>
                        <div class="project-detail">
                            <h4>${translations[currentLang].project_contribution}</h4>
                            <p>${getLocalizedText(project.contribution)}</p>
                        </div>
                        <div class="project-stack-label">${translations[currentLang].stack_label}</div>
                        <div class="project-stack">
                            ${stack.map((item) => `<span class="stack-tag">${item}</span>`).join('')}
                        </div>
                        <div class="project-links">
                            ${repoLink || `<span class="project-link-placeholder">${translations[currentLang].project_repo_missing}</span>`}
                            ${liveLink || `<span class="project-link-placeholder">${translations[currentLang].project_live_missing}</span>`}
                        </div>
                    </article>
                `;
            })
            .join('');
    }

    function renderGithubCard() {
        if (!githubCard) {
            return;
        }

        const hasGithub = Boolean(siteConfig.githubUrl);
        const hasLinkedin = Boolean(siteConfig.linkedinUrl);
        const githubLabel = getGithubLabel();
        const linkedinLabel = getLinkedinLabel();

        githubCard.innerHTML = `
            <div class="card-heading">
                <span class="status-pill ${hasGithub ? 'ready' : 'pending'}">
                    ${hasGithub ? translations[currentLang].github_ready : translations[currentLang].github_missing}
                </span>
                <h3>${translations[currentLang].github_card_title}</h3>
                <p>${translations[currentLang].github_card_description}</p>
            </div>
            <div class="github-meta">
                <i class="fab fa-github"></i>
                <span>${githubLabel}</span>
            </div>
            ${hasLinkedin ? `
            <div class="github-meta">
                <i class="fab fa-linkedin"></i>
                <span>${linkedinLabel}</span>
            </div>
            ` : ''}
            ${hasGithub
                ? `<a href="${siteConfig.githubUrl}" class="cta-button" target="_blank" rel="noopener">${translations[currentLang].github_cta}</a>`
                : `<p class="setup-note">${translations[currentLang].github_setup_note}</p>`}
        `;

        if (githubContact) {
            if (hasGithub) {
                githubContact.href = siteConfig.githubUrl;
                githubContact.classList.remove('hidden');
                githubContactText.textContent = githubLabel;
            } else {
                githubContact.classList.add('hidden');
            }
        }

        if (linkedinContact) {
            if (hasLinkedin) {
                linkedinContact.href = siteConfig.linkedinUrl;
                linkedinContact.classList.remove('hidden');
                linkedinContactText.textContent = linkedinLabel;
            } else {
                linkedinContact.classList.add('hidden');
            }
        }
    }

    function renderGallery(items) {
        galleryGrid.innerHTML = '';

        if (!Array.isArray(items) || items.length === 0) {
            galleryGrid.innerHTML = `<div class="empty-state">${translations[currentLang].empty_state}</div>`;
            return;
        }

        items.forEach((item, index) => {
            const itemElement = document.createElement('div');
            itemElement.className = `gallery-item ${item.type}-type`;
            itemElement.dataset.category = item.category;
            itemElement.style.animationDelay = `${index * 0.05}s`;

            let contentHTML = '';

            if (item.type === 'image') {
                contentHTML = `<img src="${item.path}" alt="${getGalleryTitle(item)}" loading="lazy">`;
            } else if (item.type === 'video') {
                contentHTML = `
                    <video src="${item.path}" muted loop playsinline></video>
                    <i class="fas fa-play-circle play-icon"></i>
                `;
            } else if (item.type === 'document') {
                contentHTML = `<i class="fas fa-file-pdf document-icon"></i>`;
            }

            itemElement.innerHTML = `
                <div class="gallery-item-inner">
                    ${contentHTML}
                    <div class="item-overlay">
                        <span class="item-category" data-cat="${item.category}">${getCategoryName(item.category)}</span>
                        <h3 class="item-title">${getGalleryTitle(item)}</h3>
                    </div>
                </div>
            `;

            if (item.type === 'video') {
                const video = itemElement.querySelector('video');
                itemElement.addEventListener('mouseenter', () => video.play().catch(() => {}));
                itemElement.addEventListener('mouseleave', () => video.pause());
            }

            itemElement.addEventListener('click', () => openLightbox(item, getGalleryTitle(item)));
            galleryGrid.appendChild(itemElement);
        });
    }

    function renderCurrentGallery() {
        if (typeof portfolioData === 'undefined') {
            galleryGrid.innerHTML = `<div class="empty-state">${translations[currentLang].error_state}</div>`;
            return;
        }

        const filteredItems = currentFilter === 'all'
            ? portfolioData
            : portfolioData.filter((item) => item.category === currentFilter);

        renderGallery(filteredItems);
    }

    function setActiveFilter(filterValue) {
        currentFilter = filterValue;

        filterBtns.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.filter === filterValue);
            btn.setAttribute('aria-pressed', String(btn.dataset.filter === filterValue));
        });

        renderCurrentGallery();
    }

    function openLightbox(item, displayName) {
        lightboxContent.innerHTML = '';
        lightboxCaption.textContent = displayName;

        if (item.type === 'image') {
            const img = document.createElement('img');
            img.src = item.path;
            img.alt = displayName;
            lightboxContent.appendChild(img);
        } else if (item.type === 'video') {
            const video = document.createElement('video');
            video.src = item.path;
            video.controls = true;
            video.autoplay = true;
            lightboxContent.appendChild(video);
        } else if (item.type === 'document') {
            const iframe = document.createElement('iframe');
            iframe.src = item.path;
            lightboxContent.appendChild(iframe);
        }

        lightbox.classList.add('active');
        window.requestAnimationFrame(() => {
            if (lightbox.classList.contains('active')) {
                lightbox.classList.add('is-visible');
            }
        });
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        lightbox.classList.remove('is-visible');
        document.body.style.overflow = '';

        setTimeout(() => {
            lightboxContent.innerHTML = '';
        }, 300);
    }

    function toggleTheme() {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        const themeIcon = themeToggle.querySelector('i');

        if (isDark) {
            document.body.removeAttribute('data-theme');
            themeIcon.className = 'fas fa-moon';
            localStorage.setItem('theme', 'light');
        } else {
            document.body.setAttribute('data-theme', 'dark');
            themeIcon.className = 'fas fa-sun';
            localStorage.setItem('theme', 'dark');
        }
    }

    function applySavedTheme() {
        const savedTheme = localStorage.getItem('theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const shouldUseDarkTheme = savedTheme === 'dark' || (!savedTheme && systemPrefersDark);

        if (shouldUseDarkTheme) {
            document.body.setAttribute('data-theme', 'dark');
            themeToggle.querySelector('i').className = 'fas fa-sun';
        }
    }

    function applyLanguage() {
        document.documentElement.lang = currentLang;
        document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
        document.title = translations[currentLang].title;

        document.querySelectorAll('[data-i18n-meta]').forEach((element) => {
            const key = element.getAttribute('data-i18n-meta');
            element.setAttribute('content', translations[currentLang][key]);
        });

        document.querySelectorAll('[data-i18n]').forEach((element) => {
            const key = element.getAttribute('data-i18n');

            if (translations[currentLang][key] !== undefined) {
                element.textContent = translations[currentLang][key];
            }
        });

        document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
            const key = element.getAttribute('data-i18n-aria');
            if (translations[currentLang][key] !== undefined) {
                element.setAttribute('aria-label', translations[currentLang][key]);
            }
        });

        langToggle.textContent = currentLang === 'ar' ? 'English' : 'العربية';
        langToggle.setAttribute('aria-label', translations[currentLang].switch_language);
        themeToggle.setAttribute('aria-label', translations[currentLang].theme_toggle);
        renderHeroSkills();
        renderSkillCategories();
        renderLearningGoals();
        renderProgrammingHighlights();
        renderExperience();
        renderInterests();
        renderProgrammingProjects();
        renderGithubCard();
        renderCurrentGallery();
    }

    langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        localStorage.setItem('language', currentLang);
        applyLanguage();
    });

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => setActiveFilter(btn.dataset.filter));
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox || event.target === lightboxContent) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    themeToggle.addEventListener('click', toggleTheme);

    applySavedTheme();
    applyLanguage();
    renderExperience();
    renderInterests();
    document.getElementById('currentYear').textContent = String(new Date().getFullYear());

    const glowCardSelector = '.info-card, .skills-panel, .project-card, .highlight-card';
    const supportsPointerGlow = window.matchMedia('(hover: hover) and (pointer: fine)').matches
        && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (supportsPointerGlow) {
        let pointerFrame = 0;
        let activeGlowCard = null;
        let pointerX = 0;
        let pointerY = 0;

        document.addEventListener('pointermove', (event) => {
            const target = event.target instanceof Element ? event.target : null;
            const card = target?.closest(glowCardSelector);

            if (!card) {
                if (activeGlowCard) {
                    activeGlowCard.style.removeProperty('--pointer-x');
                    activeGlowCard.style.removeProperty('--pointer-y');
                    activeGlowCard = null;
                }
                return;
            }

            const bounds = card.getBoundingClientRect();
            pointerX = `${event.clientX - bounds.left}px`;
            pointerY = `${event.clientY - bounds.top}px`;
            activeGlowCard = card;

            if (!pointerFrame) {
                pointerFrame = window.requestAnimationFrame(() => {
                    activeGlowCard?.style.setProperty('--pointer-x', pointerX);
                    activeGlowCard?.style.setProperty('--pointer-y', pointerY);
                    pointerFrame = 0;
                });
            }
        });

        document.addEventListener('pointerout', (event) => {
            const target = event.target instanceof Element ? event.target : null;
            const card = target?.closest(glowCardSelector);
            const nextTarget = event.relatedTarget instanceof Element ? event.relatedTarget : null;

            if (card && !card.contains(nextTarget)) {
                card.style.removeProperty('--pointer-x');
                card.style.removeProperty('--pointer-y');
                if (activeGlowCard === card) {
                    activeGlowCard = null;
                }
            }
        });
    }

    const sectionNavigation = Array.from(document.querySelectorAll('.site-nav-links a[href^="#"]'))
        .map((link) => ({ link, section: document.getElementById(link.hash.slice(1)) }))
        .filter(({ section }) => section);
    let sectionNavigationFrame = 0;
    function updateSectionNavigation() {
        sectionNavigationFrame = 0;
        const activationPoint = window.innerHeight * 0.4;
        const activeLink = sectionNavigation
            .filter(({ section }) => section.getBoundingClientRect().top <= activationPoint)
            .sort((first, second) => second.section.getBoundingClientRect().top - first.section.getBoundingClientRect().top)[0]
            ?.link;

        if (!activeLink) return;

        sectionNavigation.forEach(({ link }) => {
            if (link === activeLink) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    window.addEventListener('scroll', () => {
        if (!sectionNavigationFrame) {
            sectionNavigationFrame = window.requestAnimationFrame(updateSectionNavigation);
        }
    }, { passive: true });
    window.addEventListener('resize', updateSectionNavigation);
    updateSectionNavigation();

    // Scroll-triggered reveal animations
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .section-hidden').forEach((el) => {
        revealObserver.observe(el);
    });

});
