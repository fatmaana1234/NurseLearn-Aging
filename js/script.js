/**
 * ElderCare Hub - Main JavaScript
 * Handles i18n, Theme Toggling, Smooth Scrolling, Scroll Animations, Quizzes, Projects & Reviews
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==============================
       0. PRELOADER & ENTRY
    ============================== */
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => { preloader.classList.add('fade-out'); }, 1000);
        });
        setTimeout(() => {
            if (!preloader.classList.contains('fade-out')) preloader.classList.add('fade-out');
        }, 3000);
    }

    /* ==============================
       1. TRANSLATION DICTIONARY (i18n)
    ============================== */
    const translations = {
        en: {
            pageTitle: "Educational Website for first year Nursing Students about Aging & Elderly Care",
            logoPart1: "ElderCare", logoPart2: "Hub",
            navAbout: "About", navAssessment: "Assessment", navModules: "Modules",
            navProjects: "Projects", navReviews: "Reviews", navContact: "Contact",
            heroTitle: "Educational Website for first year Nursing Students about Aging & Elderly Care",
            heroDesc: "Raise your awareness, explore engaging high-quality educational videos, and deepen your knowledge of elderly care.",
            btnStart: "Start Learning", btnAssessment: "Take Pre-Assessment",
            aboutTitle: "Why Study Aging?",
            aboutSubtitle: "Understanding gerontology is critical for providing compassionate and effective care.",
            aboutNeed: "The Growing Need",
            aboutNeedDesc: "With global life expectancy rising, older adults are forming a major demographic in healthcare. You will encounter elderly patients in almost every specialty.",
            aboutCare: "Specialized Care",
            aboutCareDesc: "Aging brings specific physiological and psychological changes. Learning this helps separate normal aging from actual signs of illness, preventing misdiagnosis.",
            aboutHelp: "How We Help",
            aboutHelpDesc: "This platform simplifies complex concepts into bite-sized videos and interactive quizzes, reinforcing your understanding every step of the way.",
            assessmentTitle: "Check Your Knowledge",
            assessmentSubtitle: "Take this quick pre-assessment before diving into our learning materials.",
            q1: "1. Which of the following is considered a normal physiological aging process?",
            q1o1: "Severe dementia and memory loss", q1o2: "Decreased elasticity of blood vessels",
            q1o3: "Chronic and severe joint pain", q1o4: "Total loss of nutrient absorption",
            q2: "2. What is the most common cause of non-fatal injuries in older adults?",
            q2o1: "Burns", q2o2: "Motor vehicle accidents", q2o3: "Falls", q2o4: "Poisoning",
            q3: "3. How does the respiratory system change as a person ages?",
            q3o1: "Increased vital capacity", q3o2: "Decreased cough reflex",
            q3o3: "Thinner mucus production", q3o4: "Increased lung elasticity",
            q4: "4. What is a key sign of delirium rather than dementia?",
            q4o1: "Gradual onset over months or years", q4o2: "Sudden onset of confusion",
            q4o3: "Irreversible cognitive decline", q4o4: "Steady progressive memory loss",
            q5: "5. What strategy is effective for combating osteoporosis complications?",
            q5o1: "Complete bed rest", q5o2: "Weight-bearing exercises and calcium",
            q5o3: "High sodium diet", q5o4: "Avoiding all physical activity",
            selectDefault: "Select an answer...",
            btnSubmit: "Submit Pre-Assessment",
            assessmentSuccess: "Assessment complete! We've recorded your baseline. Now head over to the Learning Modules to build your expertise.",
            modulesTitle: "Educational Content",
            modulesSubtitle: "Explore our core modules designed specifically for nursing students. Watch the videos and test your knowledge!",
            mod1Title: "Module 1: Physiological Changes in Aging",
            mod2Title: "Module 2: Common Problems in the Elderly",
            motivationTitle: "Track Your Progress!",
            motivationSubtitle: "Every video you watch and quiz you complete brings you one step closer to becoming a compassionate, knowledgeable nurse.",
            contactTitle: "Get in Touch",
            contactSubtitle: "Have questions or suggestions for more topics? Let us know.",
            labelName: "Full Name", phName: "Your Name",
            labelEmail: "Email Address", phEmail: "student@nursing.edu",
            labelMessage: "Message", phMessage: "How can we help?",
            btnSend: "Send Message",
            contactSuccess: "Message sent successfully!",
            footerDesc: "Empowering the next generation of nurses through simplified, structured learning.",
            footerLinks: "Quick Links",
            footerRights: "© 2026 ElderCare Learning Hub. All rights reserved.",
            footerDisclaimer: "Disclaimer: The content provided is for educational purposes for nursing students and does not substitute for professional medical advice, diagnosis, or treatment.",
            modalSubtitle: "Test your knowledge from the video.",
            btnSubmitQuiz: "Submit Answers",
            langToggle: "عربي",
            noVideos: "Videos will be added soon. Check back later!",
            btnQuiz: "Take Quiz",
            scorePrefix: "You scored",
            learningProgress: "Learning Progress",
            projectsTitle: "My Projects",
            projectsSubtitle: "A showcase of my professional work in web development and beyond.",
            wpProjects: "WordPress Projects",
            otherProjects: "Other Projects",
            reviewsTitle: "Customer Reviews",
            reviewsSubtitle: "What visitors say about this platform.",
            addReview: "Share Your Opinion",
            ratingLabel: "Your Rating",
            reviewText: "Your Opinion",
            phReview: "What do you think about this website?",
            btnSubmitReview: "Submit Review",
            reviewSuccess: "Thank you for your review! It has been added.",
            viewProject: "View Project",
            tagWordPress: "WordPress",
            tagWebDev: "Web Development",
            noReviews: "Be the first to leave a review!",
            adminTitle: "Admin Panel - Add Project",
            projTitle: "Project Title",
            projDesc: "Project Description",
            projCategory: "Category",
            btnAddProject: "Add Project",
            navAdminLogin: "Admin Access",
            adminPrompt: "Enter Admin Password:",
            adminWrong: "Incorrect Password!",
            projectAdded: "Project added successfully!"
        },
        ar: {
            pageTitle: "موقع تعليمي لطلاب التمريض في السنة الأولى عن الشيخوخة ورعاية كبار السن",
            logoPart1: "رعاية", logoPart2: "كبار السن",
            navAbout: "حول", navAssessment: "التقييم", navModules: "الوحدات",
            navProjects: "المشاريع", navReviews: "الآراء", navContact: "تواصل معنا",
            heroTitle: "موقع تعليمي لطلاب التمريض في السنة الأولى عن الشيخوخة ورعاية كبار السن",
            heroDesc: "ارفع وعيك، واستكشف مقاطع فيديو تعليمية تفاعلية، وعمق معرفتك برعايتهم.",
            btnStart: "ابدأ التعلم", btnAssessment: "خذ التقييم المبدئي",
            aboutTitle: "لماذا ندرس الشيخوخة?",
            aboutSubtitle: "يعد فهم طب الشيخوخة أمرًا ضروريًا لتقديم رعاية فعالة ورحيمة.",
            aboutNeed: "الحاجة المتزايدة",
            aboutNeedDesc: "مع ارتفاع متوسط العمر، يشكل كبار السن شريحة كبيرة في الرعاية الصحية. ستواجه مرضى مسنين في كل تخصص تقريبًا.",
            aboutCare: "رعاية متخصصة",
            aboutCareDesc: "تجلب الشيخوخة تغيرات فسيولوجية ونفسية محددة. تعلم ذلك يساعد على التفرقة بين الشيخوخة الطبيعية وعلامات المرض الفعلية.",
            aboutHelp: "كيف نساعدك",
            aboutHelpDesc: "تبسط المنصة المفاهيم المعقدة من خلال مقاطع فيديو قصيرة واختبارات تفاعلية تعزز فهمك خطوة بخطوة.",
            assessmentTitle: "اختبر معلوماتك",
            assessmentSubtitle: "خذ هذا التقييم السريع قبل التعمق في المواد التعليمية.",
            q1: "١. أي مما يلي يعتبر تغيراً فسيولوجياً طبيعياً للشيخوخة؟",
            q1o1: "الخرف الشديد وفقدان الذاكرة", q1o2: "انخفاض مرونة الأوعية الدموية",
            q1o3: "آلام المفاصل المزمنة والشديدة", q1o4: "الفقدان التام لامتصاص العناصر الغذائية",
            q2: "٢. ما هو السبب الأكثر شيوعًا للإصابات غير المميتة لدى كبار السن؟",
            q2o1: "الحروق", q2o2: "حوادث السيارات", q2o3: "السقوط", q2o4: "التسمم",
            q3: "٣. كيف يتغير الجهاز التنفسي مع تقدم العمر؟",
            q3o1: "زيادة السعة الحيوية", q3o2: "ضعف منعكس السعال",
            q3o3: "إنتاج مخاط أرق", q3o4: "زيادة مرونة الرئة",
            q4: "٤. ما هي العلامة الرئيسية للهذيان بدلاً من الخرف؟",
            q4o1: "بداية تدريجية على مدى أشهر أو سنوات", q4o2: "بداية مفاجئة للارتباك",
            q4o3: "تدهور إدراكي لا رجعة فيه", q4o4: "فقدان الذاكرة التدريجي الثابت",
            q5: "٥. ما هي الاستراتيجية الفعالة لمكافحة مضاعفات هشاشة العظام؟",
            q5o1: "الراحة التامة في الفراش", q5o2: "تمارين تحمل الوزن وتناول الكالسيوم",
            q5o3: "نظام غذائي عالي الصوديوم", q5o4: "تجنب كافة الأنشطة البدنية",
            selectDefault: "اختر إجابة...",
            btnSubmit: "إرسال التقييم",
            assessmentSuccess: "اكتمل التقييم! لقد سجلنا مستواك الأساسي. تفضل بالانتقال إلى الوحدات التعليمية لتبدأ التعلم.",
            modulesTitle: "المحتوى التعليمي",
            modulesSubtitle: "استكشف وحداتنا الأساسية المصممة لطلاب التمريض. يمكنك مشاهدة مقاطع الفيديو هنا!",
            mod1Title: "الوحدة الأولى: التغيرات الفسيولوجية",
            mod2Title: "الوحدة الثانية: المشاكل الشائعة لدى كبار السن",
            motivationTitle: "تتبع تقدمك!",
            motivationSubtitle: "كل فيديو تشاهده وكل اختبار تكمله يجعلك أقرب خطوة لتصبح ممرضًا ناجحًا وكفواً.",
            contactTitle: "تواصل معنا",
            contactSubtitle: "هل لديك أسئلة أو مقترحات؟ يسعدنا سماعها.",
            labelName: "الاسم بالكامل", phName: "مثال: مريم أحمد",
            labelEmail: "البريد الإلكتروني", phEmail: "student@nursing.edu",
            labelMessage: "رسالتك", phMessage: "كيف يمكننا مساعدتك؟",
            btnSend: "إرسال الرسالة",
            contactSuccess: "تم إرسال الرسالة بنجاح!",
            footerDesc: "تمكين الجيل القادم من الممرضين من خلال تعليم مبسط ومنظم.",
            footerLinks: "روابط سريعة",
            footerRights: "© 2026 جميع الحقوق محفوظة لمركز تعليم رعاية كبار السن.",
            footerDisclaimer: "تنبيه: المحتوى المقدم مخصص للأغراض التعليمية ولا يغني عن الاستشارة الطبية المتخصصة.",
            modalSubtitle: "اختبر معلوماتك من مقطع الفيديو.",
            btnSubmitQuiz: "إرسال الإجابات",
            langToggle: "English",
            noVideos: "سيتم إضافة مقاطع الفيديو قريباً. يرجى التحقق لاحقاً!",
            btnQuiz: "إبدء الاختبار",
            scorePrefix: "لقد سجلت",
            learningProgress: "تقدم التعلم",
            projectsTitle: "مشاريعي",
            projectsSubtitle: "عرض لأعمالي الاحترافية في تطوير المواقع وغيرها.",
            wpProjects: "مواقع ووردبريس",
            otherProjects: "مشاريع أخرى",
            reviewsTitle: "آراء الزوار",
            reviewsSubtitle: "ماذا يقول زوار الموقع عن تجربتهم.",
            addReview: "شاركنا رأيك",
            ratingLabel: "تقييمك",
            reviewText: "رأيك",
            phReview: "ما رأيك في هذا الموقع؟",
            btnSubmitReview: "إرسال الرأي",
            reviewSuccess: "شكراً لك على تقييمك! تمت الإضافة بنجاح.",
            viewProject: "عرض المشروع",
            tagWordPress: "ووردبريس",
            tagWebDev: "تطوير مواقع",
            noReviews: "كن أول من يترك تقييماً!",
            adminTitle: "لوحة التحكم - إضافة مشروع",
            projTitle: "عنوان المشروع",
            projDesc: "وصف المشروع",
            projCategory: "الفئة",
            btnAddProject: "إضافة المشروع",
            navAdminLogin: "دخول الإدارة",
            adminPrompt: "أدخل كلمة مرور الإدارة:",
            adminWrong: "كلمة المرور غير صحيحة!",
            projectAdded: "تم إضافة المشروع بنجاح!"
        }
    };

    let currentLang = localStorage.getItem('lang') || 'en';

    /* ==============================
       2. ALL DATA (must be declared early)
    ============================== */
    const learningData = {
        physiological: [
            /*
            Example Object shape to add later:
            {
                id: 'physio-1',
                title: 'Cardiovascular Changes',
                description: 'Understand how the heart and blood vessels age.',
                videoText: 'Video: Cardiovascular Aging',
                questions: [
                    { q: "What happens to blood vessels as humans age?", opts: ["They become more elastic", "They become stiffer", "Shrink", "No change"], a: 1 }
                ]
            }
            */
        ],
        problems: [
            /* Add problems module videos here */
        ]
    };

    let projectsData = JSON.parse(localStorage.getItem('userProjects')) || {
        wordpress: [
            { id: 'wp-1', title: 'Medical Portfolio', desc: 'A custom WordPress site for medical professionals with full RTL support.', tag: 'tagWordPress' },
            { id: 'wp-2', title: 'Elderly Care Blog', desc: 'Educational blog built with WordPress and Elementor for senior care services.', tag: 'tagWordPress' }
        ],
        other: [
            { id: 'oth-1', title: 'Assessment System', desc: 'Pure JS/HTML interactive student assessment platform with bilingual support.', tag: 'tagWebDev' },
            { id: 'oth-2', title: 'Nursing Dashboard', desc: 'Interactive dashboard for tracking nursing student progress and patient data.', tag: 'tagWebDev' }
        ]
    };

    let reviewsData = JSON.parse(localStorage.getItem('userReviews')) || [
        { name: 'Dr. Sarah Ahmed', rating: 5, text: 'Excellent educational material for nursing students! Very well organized.' },
        { name: 'Sameh Mahmoud', rating: 4, text: 'Very helpful and easy to navigate. I recommend it for all first-year students.' }
    ];

    /* ==============================
       3. LANGUAGE SYSTEM (i18n)
    ============================== */
    function applyLanguage(lang) {
        document.documentElement.setAttribute('lang', lang);
        document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                el.placeholder = translations[lang][key];
            }
        });
        currentLang = lang;
        localStorage.setItem('lang', lang);
        renderContent();
    }

    const langToggleBtn = document.getElementById('lang-toggle');
    langToggleBtn.addEventListener('click', () => {
        applyLanguage(currentLang === 'en' ? 'ar' : 'en');
    });

    /* ==============================
       4. THEME TOGGLE
    ============================== */
    const themeToggle = document.getElementById('theme-toggle');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        moonIcon.classList.add('hidden');
        sunIcon.classList.remove('hidden');
    }

    themeToggle.addEventListener('click', () => {
        const theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            moonIcon.classList.remove('hidden');
            sunIcon.classList.add('hidden');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            moonIcon.classList.add('hidden');
            sunIcon.classList.remove('hidden');
        }
    });

    /* ==============================
       5. MOBILE NAVIGATION
    ============================== */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');

    hamburger.addEventListener('click', () => navLinks.classList.toggle('active'));
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) navLinks.classList.remove('active');
        });
    });

    /* ==============================
       6. SCROLL ANIMATIONS
    ============================== */
    const faders = document.querySelectorAll('.fade-in-section');
    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

    faders.forEach(fader => appearOnScroll.observe(fader));

    const progressBar = document.getElementById('main-progress-bar');
    const progressPercent = document.getElementById('progress-percent');
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    progressBar.style.width = '65%';
                    progressPercent.innerText = '65%';
                }, 500);
            }
        });
    }, { threshold: 0.5 });
    if (progressBar) progressObserver.observe(progressBar);

    /* ==============================
       7. FORMS
    ============================== */
    const preAssessmentForm = document.getElementById('pre-assessment-form');
    const preAssessmentResult = document.getElementById('pre-assessment-result');

    preAssessmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        preAssessmentResult.classList.remove('hidden');
        preAssessmentResult.classList.add('result-success');
        preAssessmentResult.innerText = translations[currentLang].assessmentSuccess;
        preAssessmentForm.querySelector('button[type="submit"]').style.display = 'none';
        preAssessmentForm.querySelectorAll('select').forEach(s => s.disabled = true);
    });

    const contactForm = document.getElementById('contact-form');
    const contactResult = document.getElementById('contact-result');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        contactResult.classList.remove('hidden');
        contactResult.classList.add('result-success');
        contactResult.innerText = translations[currentLang].contactSuccess;
        contactForm.reset();
        setTimeout(() => {
            contactResult.classList.add('hidden');
            contactResult.classList.remove('result-success');
        }, 5000);
    });

    /* ==============================
       8. RENDER FUNCTIONS
    ============================== */
    const physioGrid = document.getElementById('physio-grid');
    const problemsGrid = document.getElementById('problems-grid');
    const wpProjectsGrid = document.getElementById('wp-projects-grid');
    const otherProjectsGrid = document.getElementById('other-projects-grid');
    const reviewsDisplay = document.getElementById('reviews-display');

    function createVideoCard(dataObj) {
        const card = document.createElement('div');
        card.className = 'video-card';
        card.innerHTML = `
            <div class="video-placeholder">${dataObj.videoText}</div>
            <div class="video-content">
                <h4>${dataObj.title}</h4>
                <p>${dataObj.description}</p>
                <button class="btn btn-secondary quiz-btn" data-id="${dataObj.id}">
                    ${translations[currentLang].btnQuiz}
                </button>
            </div>
        `;
        return card;
    }

    function createProjectCard(proj) {
        const card = document.createElement('div');
        card.className = 'video-card';
        
        let placeholderHtml = proj.image 
            ? `<div class="video-placeholder is-project" style="background-image: url('${proj.image}'); background-size: cover; background-position: center;"></div>`
            : `<div class="video-placeholder is-project" style="background:var(--bg-light);">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5">
                    <rect x="3" y="3" width="18" height="18" rx="3"/>
                    <path d="M3 9h18M9 21V9"/>
                </svg>
            </div>`;

        card.innerHTML = `
            ${placeholderHtml}
            <div class="video-content">
                <span class="project-tag">${translations[currentLang][proj.tag] || proj.tag}</span>
                <h4>${proj.title}</h4>
                <p>${proj.desc}</p>
                <button class="btn btn-secondary">${translations[currentLang].viewProject}</button>
            </div>
        `;
        return card;
    }

    function createReviewCard(rev) {
        const card = document.createElement('div');
        card.className = 'review-card';
        let starsHtml = '';
        for (let i = 1; i <= 5; i++) {
            starsHtml += `<span style="color:${i <= rev.rating ? '#f1c40f' : '#ccc'}">★</span>`;
        }
        card.innerHTML = `
            <div class="rating">${starsHtml}</div>
            <p class="review-text">"${rev.text}"</p>
            <div class="reviewer-name">${rev.name}</div>
        `;
        return card;
    }

    function renderContent() {
        // 1. Learning Modules
        physioGrid.innerHTML = '';
        problemsGrid.innerHTML = '';
        if (learningData.physiological.length === 0) {
            physioGrid.innerHTML = `<div class="no-videos-message">${translations[currentLang].noVideos}</div>`;
        } else {
            learningData.physiological.forEach(item => physioGrid.appendChild(createVideoCard(item)));
        }
        if (learningData.problems.length === 0) {
            problemsGrid.innerHTML = `<div class="no-videos-message">${translations[currentLang].noVideos}</div>`;
        } else {
            learningData.problems.forEach(item => problemsGrid.appendChild(createVideoCard(item)));
        }

        // 2. Projects
        wpProjectsGrid.innerHTML = '';
        otherProjectsGrid.innerHTML = '';
        projectsData.wordpress.forEach(p => wpProjectsGrid.appendChild(createProjectCard(p)));
        projectsData.other.forEach(p => otherProjectsGrid.appendChild(createProjectCard(p)));

        // 3. Reviews
        reviewsDisplay.innerHTML = '';
        if (reviewsData.length === 0) {
            reviewsDisplay.innerHTML = `<p style="text-align:center;color:var(--text-light);grid-column:1/-1;">${translations[currentLang].noReviews}</p>`;
        } else {
            reviewsData.forEach(r => reviewsDisplay.appendChild(createReviewCard(r)));
        }

        // Re-attach quiz buttons
        attachQuizModalEvents();
    }

    /* ==============================
       9. STAR RATING (Reviews)
    ============================== */
    const starEls = document.querySelectorAll('#rating-stars .star');
    const ratingValueInput = document.getElementById('rating-value');

    function updateStarDisplay(val) {
        starEls.forEach(s => {
            const sVal = parseInt(s.getAttribute('data-value'));
            s.classList.toggle('active', sVal <= val);
        });
    }

    starEls.forEach(star => {
        star.addEventListener('click', () => {
            const val = parseInt(star.getAttribute('data-value'));
            ratingValueInput.value = val;
            updateStarDisplay(val);
        });
        star.addEventListener('mouseover', () => {
            updateStarDisplay(parseInt(star.getAttribute('data-value')));
        });
    });

    document.getElementById('rating-stars').addEventListener('mouseleave', () => {
        updateStarDisplay(parseInt(ratingValueInput.value));
    });

    updateStarDisplay(5); // default 5 stars

    /* ==============================
       10. REVIEW FORM SUBMISSION
    ============================== */
    const reviewForm = document.getElementById('review-form');
    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('review-name').value.trim();
        const rating = parseInt(ratingValueInput.value);
        const text = document.getElementById('review-content').value.trim();

        if (!name || !text) return;

        reviewsData.unshift({ name, rating, text });
        localStorage.setItem('userReviews', JSON.stringify(reviewsData));

        reviewForm.reset();
        ratingValueInput.value = 5;
        updateStarDisplay(5);

        renderContent();

        // Scroll to show new review
        reviewsDisplay.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Show success flash
        const successMsg = document.createElement('div');
        successMsg.className = 'result-message result-success';
        successMsg.style.maxWidth = '400px';
        successMsg.style.margin = '15px auto 0';
        successMsg.innerText = translations[currentLang].reviewSuccess;
        reviewForm.parentElement.appendChild(successMsg);
        setTimeout(() => successMsg.remove(), 4000);
    });

    /* ==============================
       11. QUIZ MODAL LOGIC
    ============================== */
    const quizModal = document.getElementById('quiz-modal');
    const closeBtn = document.querySelector('.close-btn');
    const quizContainer = document.getElementById('quiz-container');
    const modalTitle = document.getElementById('modal-title');
    const submitQuizBtn = document.getElementById('submit-quiz');
    const quizResults = document.getElementById('quiz-results');
    const scoreDisplay = document.getElementById('score-display');
    const feedbackContainer = document.getElementById('feedback-container');
    let currentQuizData = null;

    function attachQuizModalEvents() {
        document.querySelectorAll('.quiz-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const quizId = e.target.getAttribute('data-id');
                const allItems = [...learningData.physiological, ...learningData.problems];
                currentQuizData = allItems.find(item => item.id === quizId);
                if (currentQuizData) {
                    renderQuiz(currentQuizData);
                    quizModal.classList.add('show');
                    document.body.style.overflow = 'hidden';
                }
            });
        });
    }

    const closeModal = () => {
        quizModal.classList.remove('show');
        document.body.style.overflow = 'auto';
        setTimeout(() => {
            quizContainer.innerHTML = '';
            quizResults.classList.add('hidden');
            submitQuizBtn.style.display = 'block';
        }, 300);
    };

    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => { if (e.target === quizModal) closeModal(); });

    function renderQuiz(data) {
        modalTitle.innerText = data.title;
        quizContainer.innerHTML = '';
        quizResults.classList.add('hidden');
        feedbackContainer.innerHTML = '';
        submitQuizBtn.style.display = 'block';
        data.questions.forEach((qObj, index) => {
            const questionDiv = document.createElement('div');
            questionDiv.className = 'quiz-question';
            let optionsHtml = qObj.opts.map((opt, i) => `
                <li class="quiz-option">
                    <label>
                        <input type="radio" name="question-${index}" value="${i}">
                        ${opt}
                    </label>
                </li>`).join('');
            questionDiv.innerHTML = `<h4>${index + 1}. ${qObj.q}</h4><ul class="quiz-options">${optionsHtml}</ul>`;
            quizContainer.appendChild(questionDiv);
        });
    }

    submitQuizBtn.addEventListener('click', () => {
        if (!currentQuizData) return;
        let score = 0, feedbackHtml = '', allAnswered = true;
        const total = currentQuizData.questions.length;

        currentQuizData.questions.forEach((qObj, index) => {
            const selected = document.querySelector(`input[name="question-${index}"]:checked`);
            if (!selected) { allAnswered = false; return; }
            const selectedValue = parseInt(selected.value);
            const isCorrect = selectedValue === qObj.a;
            if (isCorrect) score++;
            feedbackHtml += `
                <div class="feedback-item ${isCorrect ? 'correct' : 'incorrect'}">
                    <strong>${qObj.q}</strong>
                    <p>${currentLang === 'ar' ? 'إجابتك' : 'Your Answer'}: ${qObj.opts[selectedValue]}</p>
                    ${!isCorrect ? `<p style="color:var(--error);margin-top:5px;">${currentLang === 'ar' ? 'الإجابة الصحيحة' : 'Correct Answer'}: ${qObj.opts[qObj.a]}</p>` : ''}
                </div>`;
        });

        if (!allAnswered) {
            alert(currentLang === 'ar' ? 'يرجى الإجابة على جميع الأسئلة' : 'Please answer all questions before submitting.');
            return;
        }

        submitQuizBtn.style.display = 'none';
        quizResults.classList.remove('hidden');
        scoreDisplay.innerText = `${translations[currentLang].scorePrefix} ${score} / ${total}!`;
        feedbackContainer.innerHTML = feedbackHtml;
        scoreDisplay.style.color = score === total ? 'var(--success)' : 'var(--text-main)';
        quizResults.scrollIntoView({ behavior: 'smooth' });
    });

    /* ==============================
       12. ADMIN PANEL LOGIC
    ============================== */
    const adminLoginBtn = document.getElementById('admin-login-btn');
    const adminPanel = document.getElementById('admin-panel');
    const addProjectForm = document.getElementById('add-project-form');

    if (adminLoginBtn && adminPanel && addProjectForm) {
        adminLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const pwd = prompt(translations[currentLang].adminPrompt);
            if (pwd === "12345") {
                adminPanel.classList.remove('hidden');
                adminPanel.scrollIntoView({ behavior: 'smooth' });
            } else if (pwd !== null) {
                alert(translations[currentLang].adminWrong);
            }
        });

        addProjectForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = document.getElementById('proj-title').value.trim();
            const desc = document.getElementById('proj-desc').value.trim();
            const category = document.getElementById('proj-category').value;
            const tag = category === 'wordpress' ? 'tagWordPress' : 'tagWebDev';
            const imageInp = document.getElementById('proj-image');

            if (!title || !desc) return;

            const newId = category + '-' + Date.now();
            const newProject = { id: newId, title, desc, tag };

            const saveAndRender = () => {
                projectsData[category].push(newProject);
                
                try {
                    localStorage.setItem('userProjects', JSON.stringify(projectsData));
                } catch (err) {
                    alert("Storage limit exceeded. If you added a large image, it might not be fully saved.");
                }
                
                addProjectForm.reset();
                renderContent();
                
                const successMsg = document.createElement('div');
                successMsg.className = 'result-message result-success';
                successMsg.innerText = translations[currentLang].projectAdded;
                successMsg.style.marginTop = '15px';
                addProjectForm.appendChild(successMsg);
                setTimeout(() => successMsg.remove(), 4000);
            };

            if (imageInp.files && imageInp.files[0]) {
                const reader = new FileReader();
                reader.onload = function(evt) {
                    newProject.image = evt.target.result;
                    saveAndRender();
                };
                reader.readAsDataURL(imageInp.files[0]);
            } else {
                saveAndRender();
            }
        });
    }

    /* ==============================
       13. INITIALIZE
    ============================== */
    applyLanguage(currentLang);
});
