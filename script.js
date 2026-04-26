document.addEventListener('DOMContentLoaded', () => {
    const galleryGrid = document.getElementById('galleryGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const lightbox = document.getElementById('lightbox');
    const lightboxContent = document.getElementById('lightboxContent');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const langToggle = document.getElementById('langToggle');
    const themeToggle = document.getElementById('themeToggle');
    const profileSkills = document.getElementById('profileSkills');
    const technicalSkills = document.getElementById('technicalSkills');
    const programmingHighlights = document.getElementById('programmingHighlights');
    const programmingProjects = document.getElementById('programmingProjects');
    const githubCard = document.getElementById('githubCard');
    const githubContact = document.getElementById('githubContact');
    const githubContactText = document.getElementById('githubContactText');
    const linkedinContact = document.getElementById('linkedinContact');
    const linkedinContactText = document.getElementById('linkedinContactText');
    const metaDescription = document.querySelector('meta[name="description"]');

    const translations = {
        ar: {
            title: "معرض أعمالي | Portfolio",
            meta_description: "معرض أعمالي في مجالات الديكور، الواجهات، الجرافيك، المخططات، وتجربة المستخدم، مع قسم مخصص لمهاراتي البرمجية.",
            name: "أسامة صالح سند",
            profile_title: "مصمم معماري وداخلي | مصمم جرافيك | مبرمج",
            summary: "طالب علوم حاسوب بخلفية قوية في التصميم المعماري والتصوير الداخلي (Revit, AutoCAD, Lumion)، إلى جانب اهتمام عملي بالبرمجة وتطوير الواجهات وحل المشكلات.",
            location: "الجيزة، مصر",
            view_cv: "عرض السيرة الذاتية",
            explore_programming: "استكشف البرمجة",
            explore_portfolio: "تصفح المعرض",
            programming_eyebrow: "علوم الحاسوب والبرمجة",
            programming_heading: "الجانب البرمجي في مساري",
            programming_description: "بجانب التصميم، أعمل على تطوير نفسي في البرمجة وبناء المشاريع العملية، مع اهتمام خاص بـ Python وتطوير الواجهات وحل المشكلات.",
            focus_title: "كيف أقدّم نفسي كمبرمج",
            focus_description: "هذا القسم يوضح للزائر أن لديك مسارًا تقنيًا واضحًا بجانب أعمال التصميم.",
            technical_skills_title: "مهاراتي البرمجية",
            technical_skills_description: "عدّل هذه المهارات بما يتوافق مع ما درسته فعلًا وما أنجزته في مشاريعك.",
            projects_heading: "مشاريع برمجية",
            projects_description: "أضف هنا مشاريع الجامعة أو المشاريع الشخصية مع رابط GitHub لكل مشروع.",
            github_ready: "جاهز للنشر",
            github_missing: "أضف رابطك",
            github_card_title: "حساب GitHub",
            github_card_description: "إضافة حساب GitHub تعطي الزائر دليلًا مباشرًا على مشاريعك البرمجية وتقدمك التقني.",
            github_cta: "فتح GitHub",
            github_setup_note: "عدّل ملف profile-data.js وأضف رابط حسابك في githubUrl واسم المستخدم في githubLabel.",
            project_repo: "مستودع GitHub",
            project_live: "عرض المشروع",
            project_placeholder: "هذه بطاقة مؤقتة. استبدلها بمشروع حقيقي من دراستك أو تدريبك.",
            project_repo_hint: "أضف رابط المشروع بعد رفعه على GitHub.",
            stack_label: "التقنيات",
            gallery_eyebrow: "معرض الأعمال البصرية",
            gallery_heading: "معرض الأعمال",
            gallery_description: "نماذج من أعمالي في التصميم الداخلي والواجهات والجرافيك وتجربة المستخدم والمخططات.",
            filter_all: "الكل",
            filter_decor: "ديكور",
            filter_facad: "واجهات",
            filter_graphic: "جرافيك",
            filter_plan: "مخططات",
            filter_uiux: "تجربة المستخدم",
            filter_villa: "فلل",
            empty_state: "لا يوجد أعمال في هذا القسم حالياً.",
            error_state: "خطأ في تحميل البيانات. تأكد من تشغيل سكريبت generate_data.py"
        },
        en: {
            title: "My Portfolio",
            meta_description: "My portfolio across decor, facades, graphic design, plans, UI/UX, with a dedicated programming section.",
            name: "Osama Saleh Sanad",
            profile_title: "Architectural & Interior Designer | Graphic Designer | Programmer",
            summary: "A computer science student with a strong background in architectural design and visualization (Revit, AutoCAD, Lumion), alongside hands-on interest in programming, interface development, and problem solving.",
            location: "Giza, Egypt",
            view_cv: "View CV",
            explore_programming: "Explore Programming",
            explore_portfolio: "Browse Portfolio",
            programming_eyebrow: "Computer Science & Programming",
            programming_heading: "My Programming Side",
            programming_description: "Alongside design, I am actively building my programming skills through practical projects, with a special interest in Python, frontend development, and problem solving.",
            focus_title: "How I Present Myself as a Programmer",
            focus_description: "This section makes it clear that I have a real technical path alongside my design work.",
            technical_skills_title: "Technical Skills",
            technical_skills_description: "Edit these skills so they match what you have truly studied and built.",
            projects_heading: "Programming Projects",
            projects_description: "Show your university work or personal projects here, ideally with a GitHub link for each one.",
            github_ready: "Ready to Share",
            github_missing: "Add Your Link",
            github_card_title: "GitHub Profile",
            github_card_description: "A GitHub profile gives visitors direct proof of your coding projects and technical growth.",
            github_cta: "Open GitHub",
            github_setup_note: "Edit profile-data.js and add your account URL in githubUrl and your username in githubLabel.",
            project_repo: "GitHub Repo",
            project_live: "Live Preview",
            project_placeholder: "This is a temporary card. Replace it with a real university or training project.",
            project_repo_hint: "Add the project link after publishing it to GitHub.",
            stack_label: "Stack",
            gallery_eyebrow: "Visual Work Showcase",
            gallery_heading: "Portfolio Gallery",
            gallery_description: "Selected work in interior design, facades, graphic design, UI/UX, and technical plans.",
            filter_all: "All",
            filter_decor: "Decor",
            filter_facad: "Facades",
            filter_graphic: "Graphic",
            filter_plan: "Plans",
            filter_uiux: "UI/UX",
            filter_villa: "Villas",
            empty_state: "No works available in this section currently.",
            error_state: "Error loading data. Make sure the generate_data.py script has run."
        }
    };

    const defaultProfileConfig = {
        githubUrl: "",
        githubLabel: "",
        linkedinUrl: "",
        linkedinLabel: "",
        heroSkills: ["Python", "JavaScript", "HTML", "CSS", "Git", "GitHub"],
        technicalSkills: ["Python", "JavaScript", "HTML5", "CSS3", "Git", "Problem Solving"],
        programmingHighlights: [],
        programmingProjects: []
    };

    const siteConfig = typeof profileConfig !== 'undefined' ? profileConfig : defaultProfileConfig;
    let currentLang = localStorage.getItem('lang') || 'ar';
    let currentFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';

    function getLocalizedText(value) {
        if (typeof value === 'string') {
            return value;
        }

        if (!value || typeof value !== 'object') {
            return '';
        }

        return value[currentLang] || value.ar || value.en || '';
    }

    function getCategoryName(category) {
        return translations[currentLang][`filter_${category}`] || category;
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
            .map((skill) => `<span class="skill-tag">${skill}</span>`)
            .join('');
    }

    function renderTechnicalSkills() {
        if (!technicalSkills) {
            return;
        }

        const skills = Array.isArray(siteConfig.technicalSkills) ? siteConfig.technicalSkills : [];

        technicalSkills.innerHTML = skills
            .map((skill) => `<span class="tech-skill-tag">${skill}</span>`)
            .join('');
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
                const projectNote = project.placeholder
                    ? translations[currentLang].project_placeholder
                    : translations[currentLang].project_repo_hint;

                return `
                    <article class="project-card ${project.placeholder ? 'project-card-placeholder' : ''}">
                        <div class="project-card-top">
                            <h4>${getLocalizedText(project.name)}</h4>
                            ${project.placeholder ? '<span class="project-badge">Draft</span>' : ''}
                        </div>
                        <p class="project-description">${getLocalizedText(project.description)}</p>
                        <div class="project-stack-label">${translations[currentLang].stack_label}</div>
                        <div class="project-stack">
                            ${stack.map((item) => `<span class="stack-tag">${item}</span>`).join('')}
                        </div>
                        <div class="project-links">
                            ${repoLink}
                            ${liveLink}
                        </div>
                        ${!project.repoUrl || project.placeholder ? `<p class="project-note">${projectNote}</p>` : ''}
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
                contentHTML = `<img src="${item.path}" alt="${item.name}" loading="lazy">`;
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
                        <h3 class="item-title">${item.name}</h3>
                    </div>
                </div>
            `;

            if (item.type === 'video') {
                const video = itemElement.querySelector('video');
                itemElement.addEventListener('mouseenter', () => video.play().catch(() => {}));
                itemElement.addEventListener('mouseleave', () => video.pause());
            }

            itemElement.addEventListener('click', () => openLightbox(item));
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
        });

        renderCurrentGallery();
    }

    function openLightbox(item) {
        lightboxContent.innerHTML = '';
        lightboxCaption.textContent = item.name;

        if (item.type === 'image') {
            const img = document.createElement('img');
            img.src = item.path;
            img.alt = item.name;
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
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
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
        langToggle.textContent = currentLang === 'ar' ? 'EN' : 'عربي';

        if (metaDescription) {
            metaDescription.setAttribute('content', translations[currentLang].meta_description);
        }

        document.querySelectorAll('[data-i18n]').forEach((element) => {
            const key = element.getAttribute('data-i18n');

            if (translations[currentLang][key]) {
                element.textContent = translations[currentLang][key];
            }
        });

        renderHeroSkills();
        renderTechnicalSkills();
        renderProgrammingHighlights();
        renderProgrammingProjects();
        renderGithubCard();
        renderCurrentGallery();
    }

    function toggleLanguage() {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        localStorage.setItem('lang', currentLang);
        applyLanguage();
    }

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
    langToggle.addEventListener('click', toggleLanguage);

    applySavedTheme();
    applyLanguage();
});
