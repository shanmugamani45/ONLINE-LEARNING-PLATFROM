// Course Data
const coursesData = [
    {
        id: 1,
        title: "Complete Web Development Bootcamp",
        category: "Development",
        instructor: "Sarah Johnson",
        level: "Beginner",
        rating: 4.8,
        students: 45320,
        price: 89.99,
        duration: "52 hours",
        lessons: 312,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop",
        description: "Master web development from scratch. Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB. Build real-world projects and launch your career as a full-stack developer.",
        features: ["Lifetime Access", "Certificate of Completion", "52 hours on-demand video", "312 lessons", "Downloadable resources", "Mobile and TV access"],
        curriculum: [
            "Introduction to Web Development",
            "HTML & CSS Fundamentals",
            "JavaScript Essentials",
            "Advanced JavaScript & ES6+",
            "React.js Complete Guide",
            "Node.js & Express",
            "MongoDB & Database Design",
            "Full Stack Project Development"
        ]
    },
    {
        id: 2,
        title: "UI/UX Design Masterclass",
        category: "Design",
        instructor: "Michael Chen",
        level: "Intermediate",
        rating: 4.9,
        students: 32150,
        price: 79.99,
        duration: "38 hours",
        lessons: 245,
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
        description: "Transform into a professional UI/UX designer. Learn design thinking, Figma, prototyping, user research, and create stunning user interfaces that convert.",
        features: ["Lifetime Access", "Certificate of Completion", "38 hours on-demand video", "245 lessons", "Design resources & templates", "Portfolio projects"],
        curriculum: [
            "Design Thinking Fundamentals",
            "User Research & Analysis",
            "Wireframing & Prototyping",
            "Visual Design Principles",
            "Figma Mastery",
            "Interaction Design",
            "Usability Testing",
            "Portfolio Development"
        ]
    },
    {
        id: 3,
        title: "Data Science & Machine Learning",
        category: "Data Science",
        instructor: "Dr. Emily Rodriguez",
        level: "Advanced",
        rating: 4.7,
        students: 28940,
        price: 99.99,
        duration: "65 hours",
        lessons: 398,
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
        description: "Master data science and machine learning with Python. Learn statistics, data visualization, machine learning algorithms, deep learning, and work on real-world projects.",
        features: ["Lifetime Access", "Certificate of Completion", "65 hours on-demand video", "398 lessons", "Jupyter notebooks", "Capstone projects"],
        curriculum: [
            "Python for Data Science",
            "Statistics & Probability",
            "Data Visualization",
            "Machine Learning Fundamentals",
            "Deep Learning & Neural Networks",
            "Natural Language Processing",
            "Computer Vision",
            "Real-world ML Projects"
        ]
    },
    {
        id: 4,
        title: "Digital Marketing Complete Course",
        category: "Marketing",
        instructor: "Alex Thompson",
        level: "Beginner",
        rating: 4.6,
        students: 38720,
        price: 69.99,
        duration: "42 hours",
        lessons: 286,
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
        description: "Become a digital marketing expert. Master SEO, social media marketing, content marketing, email marketing, PPC advertising, and analytics.",
        features: ["Lifetime Access", "Certificate of Completion", "42 hours on-demand video", "286 lessons", "Marketing templates", "Real campaign examples"],
        curriculum: [
            "Digital Marketing Fundamentals",
            "SEO Mastery",
            "Social Media Marketing",
            "Content Marketing Strategy",
            "Email Marketing",
            "PPC & Google Ads",
            "Analytics & Conversion Optimization",
            "Marketing Strategy"
        ]
    },
    {
        id: 5,
        title: "Business Analytics & Intelligence",
        category: "Business",
        instructor: "David Martinez",
        level: "Intermediate",
        rating: 4.8,
        students: 22350,
        price: 84.99,
        duration: "48 hours",
        lessons: 312,
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop",
        description: "Master business analytics and intelligence. Learn SQL, Power BI, Tableau, Excel advanced techniques, and make data-driven business decisions.",
        features: ["Lifetime Access", "Certificate of Completion", "48 hours on-demand video", "312 lessons", "Business case studies", "Analytics templates"],
        curriculum: [
            "Business Analytics Fundamentals",
            "SQL for Business Analysis",
            "Excel Advanced Techniques",
            "Power BI Complete Guide",
            "Tableau Visualization",
            "Business Intelligence Strategy",
            "Predictive Analytics",
            "Business Case Studies"
        ]
    },
    {
        id: 6,
        title: "Mobile App Development with React Native",
        category: "Development",
        instructor: "Jennifer Lee",
        level: "Intermediate",
        rating: 4.7,
        students: 19850,
        price: 94.99,
        duration: "56 hours",
        lessons: 342,
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop",
        description: "Build native mobile apps for iOS and Android using React Native. Learn from basics to advanced topics and publish your apps to app stores.",
        features: ["Lifetime Access", "Certificate of Completion", "56 hours on-demand video", "342 lessons", "App development projects", "Publishing guide"],
        curriculum: [
            "React Native Fundamentals",
            "Component Development",
            "Navigation & Routing",
            "State Management with Redux",
            "Native Device Features",
            "API Integration",
            "App Optimization",
            "Publishing to App Stores"
        ]
    },
    {
        id: 7,
        title: "Artificial Intelligence & Deep Learning",
        category: "AI & ML",
        instructor: "Dr. Robert Kim",
        level: "Advanced",
        rating: 4.9,
        students: 15640,
        price: 109.99,
        duration: "72 hours",
        lessons: 456,
        image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=400&h=300&fit=crop",
        description: "Dive deep into AI and deep learning. Master neural networks, CNNs, RNNs, GANs, and work with cutting-edge AI technologies like transformers.",
        features: ["Lifetime Access", "Certificate of Completion", "72 hours on-demand video", "456 lessons", "Research papers", "Advanced projects"],
        curriculum: [
            "AI Fundamentals",
            "Neural Networks Deep Dive",
            "Convolutional Neural Networks",
            "Recurrent Neural Networks",
            "Transformers & Attention",
            "Generative Models & GANs",
            "Reinforcement Learning",
            "AI Research Projects"
        ]
    },
    {
        id: 8,
        title: "Graphic Design: Adobe Creative Suite",
        category: "Design",
        instructor: "Maria Garcia",
        level: "Beginner",
        rating: 4.8,
        students: 27430,
        price: 74.99,
        duration: "44 hours",
        lessons: 298,
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&h=300&fit=crop",
        description: "Master Adobe Photoshop, Illustrator, and InDesign. Learn graphic design principles, typography, branding, and create professional designs.",
        features: ["Lifetime Access", "Certificate of Completion", "44 hours on-demand video", "298 lessons", "Design resources", "Portfolio pieces"],
        curriculum: [
            "Design Fundamentals",
            "Adobe Photoshop Mastery",
            "Adobe Illustrator Complete",
            "Adobe InDesign Guide",
            "Typography & Layout",
            "Logo & Branding Design",
            "Print Design",
            "Portfolio Development"
        ]
    }
];

// Instructors Data
const instructorsData = [
    {
        name: "Sarah Johnson",
        title: "Full Stack Developer",
        bio: "10+ years building web applications. Former tech lead at major startups. Passionate about teaching and mentoring developers.",
        students: 45320,
        courses: 8,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop"
    },
    {
        name: "Michael Chen",
        title: "Senior UX Designer",
        bio: "Award-winning designer with 12 years of experience. Led design teams at Fortune 500 companies. Design systems expert.",
        students: 32150,
        courses: 6,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
    },
    {
        name: "Dr. Emily Rodriguez",
        title: "Data Scientist & ML Engineer",
        bio: "PhD in Computer Science. Published researcher in ML. 8 years industry experience in data science and AI applications.",
        students: 28940,
        courses: 5,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop"
    },
    {
        name: "Alex Thompson",
        title: "Digital Marketing Strategist",
        bio: "Marketing consultant for global brands. 15+ years in digital marketing. Helped launch successful marketing campaigns.",
        students: 38720,
        courses: 7,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop"
    },
    {
        name: "David Martinez",
        title: "Business Intelligence Consultant",
        bio: "Former business analyst at top consulting firms. Specializes in data visualization and business analytics.",
        students: 22350,
        courses: 4,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop"
    },
    {
        name: "Jennifer Lee",
        title: "Mobile Developer",
        bio: "Built 50+ mobile apps. React Native expert. Previously worked at leading tech companies on mobile products.",
        students: 19850,
        courses: 5,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop"
    }
];

// FAQ Data
const faqData = [
    {
        question: "How do I enroll in a course?",
        answer: "Simply browse our course catalog, select the course you're interested in, and click the 'Enroll Now' button. You'll be guided through a simple checkout process. Once enrolled, you'll have immediate access to all course materials."
    },
    {
        question: "What is your refund policy?",
        answer: "We offer a 30-day money-back guarantee on all courses. If you're not satisfied with your course for any reason within 30 days of purchase, simply contact our support team for a full refund. No questions asked."
    },
    {
        question: "Do I get a certificate after completing a course?",
        answer: "Yes! Upon successful completion of a course, you'll receive a verified certificate of completion. This certificate can be shared on LinkedIn, added to your resume, or displayed on your portfolio to showcase your new skills."
    },
    {
        question: "How long do I have access to a course?",
        answer: "Once you enroll in a course, you have lifetime access to all course materials. This includes any future updates or additions to the course content. Learn at your own pace, whenever and wherever you want."
    },
    {
        question: "Are there any prerequisites for the courses?",
        answer: "Prerequisites vary by course and are clearly listed on each course page. Beginner courses typically require no prior experience, while intermediate and advanced courses may require foundational knowledge in the subject area."
    },
    {
        question: "Can I download course videos for offline viewing?",
        answer: "Yes! All course videos can be downloaded through our mobile app, allowing you to learn on the go without an internet connection. Simply download the lessons you want to watch and access them anytime."
    },
    {
        question: "How do I become an instructor on EduVerse?",
        answer: "We're always looking for passionate instructors! Visit our 'Become an Instructor' page to learn about the application process. You'll need to submit a course proposal, create sample content, and meet our quality standards."
    },
    {
        question: "Is there a mobile app available?",
        answer: "Yes! EduVerse is available on both iOS and Android devices. Download our mobile app to access your courses, track progress, and learn on the go. All your course progress syncs seamlessly across devices."
    }
];

// DOM Elements
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const pages = document.querySelectorAll('.page');
const previewModal = document.getElementById('previewModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.querySelector('.modal-close');
const modalOverlay = document.querySelector('.modal-overlay');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadFeaturedCourses();
    loadAllCourses();
    loadInstructors();
    loadFAQ();
    setupEventListeners();
    handleNavigation();
});

// Navigation
function handleNavigation() {
    // Handle initial hash
    const hash = window.location.hash.substring(1) || 'home';
    showPage(hash);
    
    // Handle hash changes
    window.addEventListener('hashchange', () => {
        const page = window.location.hash.substring(1) || 'home';
        showPage(page);
    });
    
    // Handle navigation clicks
    document.querySelectorAll('[data-page]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            window.location.hash = page;
        });
    });
}

function showPage(pageName) {
    // Hide all pages
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageName);
    if (targetPage) {
        targetPage.classList.add('active');
        
        // Update active nav link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageName) {
                link.classList.add('active');
            }
        });
        
        // Close mobile menu
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        
        // Scroll to top
        window.scrollTo(0, 0);
    }
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Hamburger menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Load Featured Courses
function loadFeaturedCourses() {
    const container = document.getElementById('featuredCourses');
    const featured = coursesData.slice(0, 3);
    
    container.innerHTML = featured.map((course, index) => createCourseCard(course, index * 0.1)).join('');
}

// Load All Courses
function loadAllCourses() {
    const container = document.getElementById('allCourses');
    container.innerHTML = coursesData.map((course, index) => createCourseCard(course, index * 0.05)).join('');
}

// Create Course Card
function createCourseCard(course, delay) {
    return `
        <div class="course-card" style="animation-delay: ${delay}s" data-course-id="${course.id}">
            <div class="course-thumbnail">
                <img src="${course.image}" alt="${course.title}">
                <div class="course-level">${course.level}</div>
            </div>
            <div class="course-info">
                <span class="course-category">${course.category}</span>
                <h3 class="course-title">${course.title}</h3>
                <div class="course-instructor">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 8C10.21 8 12 6.21 12 4C12 1.79 10.21 0 8 0C5.79 0 4 1.79 4 4C4 6.21 5.79 8 8 8ZM8 10C5.33 10 0 11.34 0 14V16H16V14C16 11.34 10.67 10 8 10Z" fill="currentColor"/>
                    </svg>
                    ${course.instructor}
                </div>
                <div class="course-meta">
                    <div class="course-rating">
                        <span class="star">★</span>
                        ${course.rating}
                        <span>(${(course.students / 1000).toFixed(1)}k)</span>
                    </div>
                    <div class="course-price">$${course.price}</div>
                </div>
            </div>
            <div class="course-actions">
                <button class="btn-enroll" onclick="enrollCourse(${course.id})">Enroll Now</button>
            </div>
        </div>
    `;
}

// Course Card Click - Show Details
document.addEventListener('click', (e) => {
    const card = e.target.closest('.course-card');
    if (card && !e.target.closest('.btn-enroll')) {
        const courseId = parseInt(card.getAttribute('data-course-id'));
        showCourseDetails(courseId);
    }
});

// Show Course Details
function showCourseDetails(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;
    
    const detailsPage = document.getElementById('course-details');
    const content = detailsPage.querySelector('.course-details-content');
    
    content.innerHTML = `
        <div class="course-details-hero">
            <div class="container">
                <div class="course-details-grid">
                    <div class="course-details-main">
                        <span class="course-category">${course.category}</span>
                        <h1>${course.title}</h1>
                        <p class="hero-description">${course.description}</p>
                        <div class="course-details-meta">
                            <div class="meta-item">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M10 10C12.21 10 14 8.21 14 6C14 3.79 12.21 2 10 2C7.79 2 6 3.79 6 6C6 8.21 7.79 10 10 10ZM10 12C7.33 12 2 13.34 2 16V18H18V16C18 13.34 12.67 12 10 12Z" fill="currentColor"/>
                                </svg>
                                ${course.instructor}
                            </div>
                            <div class="meta-item">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M10 2C5.58 2 2 5.58 2 10C2 14.42 5.58 18 10 18C14.42 18 18 14.42 18 10C18 5.58 14.42 2 10 2ZM10 16C6.69 16 4 13.31 4 10C4 6.69 6.69 4 10 4C13.31 4 16 6.69 16 10C16 13.31 13.31 16 10 16ZM10.5 6H9V11L13.25 13.52L14 12.27L10.5 10.25V6Z" fill="currentColor"/>
                                </svg>
                                ${course.duration}
                            </div>
                            <div class="meta-item">
                                <span class="star">★</span>
                                ${course.rating} (${(course.students / 1000).toFixed(1)}k students)
                            </div>
                        </div>
                    </div>
                    <div class="course-details-sidebar">
                        <div class="course-price">$${course.price}</div>
                        <button class="btn-primary btn-block" onclick="enrollCourse(${course.id})">
                            Enroll Now
                        </button>
                        <button class="btn-ghost btn-block" onclick="previewCourse(${course.id})">
                            <svg class="play-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M6.5 5L15 10L6.5 15V5Z" fill="currentColor"/>
                            </svg>
                            Preview Course
                        </button>
                        <ul class="course-features">
                            ${course.features.map(f => `<li><span>✓</span><span>${f}</span></li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="container">
            <div class="course-details-grid">
                <div>
                    <div class="course-content-section">
                        <h2>What You'll Learn</h2>
                        <ul class="course-curriculum">
                            ${course.curriculum.map(item => `
                                <li class="curriculum-item">
                                    <span>${item}</span>
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M8 5L13 10L8 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                    </svg>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    window.location.hash = 'course-details';
}

// Preview Course Modal
function previewCourse(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;
    
    modalBody.innerHTML = `
        <div class="modal-preview-video">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                <circle cx="40" cy="40" r="40" fill="rgba(99, 102, 241, 0.1)"/>
                <path d="M32 24L56 40L32 56V24Z" fill="currentColor"/>
            </svg>
        </div>
        <div class="modal-preview-content">
            <h2>${course.title}</h2>
            <p>${course.description}</p>
            <h3>Course Highlights</h3>
            <ul class="modal-preview-features">
                ${course.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
            <button class="btn-primary btn-block" onclick="enrollCourse(${course.id}); closeModal();">
                Enroll Now - $${course.price}
            </button>
        </div>
    `;
    
    previewModal.classList.add('active');
    previewModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    previewModal.classList.remove('active');
    previewModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

// Escape key to close modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && previewModal.classList.contains('active')) {
        closeModal();
    }
});

// Enroll Course
function enrollCourse(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    alert(`🎉 Successfully enrolled in "${course.title}"!\n\nYou now have lifetime access to all course materials.`);
}

// Load Instructors
function loadInstructors() {
    const container = document.getElementById('instructorsGrid');
    
    container.innerHTML = instructorsData.map((instructor, index) => `
        <div class="instructor-card" style="animation-delay: ${index * 0.1}s">
            <div class="instructor-avatar">
                <img src="${instructor.image}" alt="${instructor.name}">
            </div>
            <h3 class="instructor-name">${instructor.name}</h3>
            <div class="instructor-title">${instructor.title}</div>
            <p class="instructor-bio">${instructor.bio}</p>
            <div class="instructor-stats">
                <div class="instructor-stat">
                    <div class="instructor-stat-number">${(instructor.students / 1000).toFixed(0)}K+</div>
                    <div class="instructor-stat-label">Students</div>
                </div>
                <div class="instructor-stat">
                    <div class="instructor-stat-number">${instructor.courses}</div>
                    <div class="instructor-stat-label">Courses</div>
                </div>
                <div class="instructor-stat">
                    <div class="instructor-stat-number">${instructor.rating}</div>
                    <div class="instructor-stat-label">Rating</div>
                </div>
            </div>
        </div>
    `).join('');
}

// Load FAQ
function loadFAQ() {
    const container = document.getElementById('faqContainer');
    
    container.innerHTML = faqData.map((item, index) => `
        <div class="faq-item" style="animation-delay: ${index * 0.05}s">
            <div class="faq-question" role="button" tabindex="0" aria-expanded="false">
                <h3>${item.question}</h3>
                <svg class="faq-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M19 9L12 16L5 9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
            </div>
            <div class="faq-answer">
                <p>${item.answer}</p>
            </div>
        </div>
    `).join('');
    
    // Add click handlers for FAQ accordion
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', toggleFAQ);
        question.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFAQ.call(question, e);
            }
        });
    });
}

// Toggle FAQ Accordion
function toggleFAQ(e) {
    const item = this.closest('.faq-item');
    const isActive = item.classList.contains('active');
    
    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(faq => {
        faq.classList.remove('active');
        faq.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });
    
    // Toggle current item
    if (!isActive) {
        item.classList.add('active');
        this.setAttribute('aria-expanded', 'true');
    }
}

// Course Search and Filters
function setupEventListeners() {
    const searchInput = document.getElementById('courseSearch');
    const categoryFilter = document.getElementById('categoryFilter');
    const levelFilter = document.getElementById('levelFilter');
    const sortFilter = document.getElementById('sortFilter');
    
    if (searchInput) {
        searchInput.addEventListener('input', filterCourses);
    }
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterCourses);
    }
    if (levelFilter) {
        levelFilter.addEventListener('change', filterCourses);
    }
    if (sortFilter) {
        sortFilter.addEventListener('change', filterCourses);
    }
    
    // Category cards filter
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            window.location.hash = 'courses';
            setTimeout(() => {
                if (categoryFilter) {
                    categoryFilter.value = category;
                    filterCourses();
                }
            }, 100);
        });
    });
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
}

// Filter Courses
function filterCourses() {
    const searchTerm = document.getElementById('courseSearch')?.value.toLowerCase() || '';
    const category = document.getElementById('categoryFilter')?.value || 'all';
    const level = document.getElementById('levelFilter')?.value || 'all';
    const sort = document.getElementById('sortFilter')?.value || 'popular';
    
    let filtered = [...coursesData];
    
    // Apply filters
    if (searchTerm) {
        filtered = filtered.filter(course => 
            course.title.toLowerCase().includes(searchTerm) ||
            course.description.toLowerCase().includes(searchTerm) ||
            course.instructor.toLowerCase().includes(searchTerm)
        );
    }
    
    if (category !== 'all') {
        filtered = filtered.filter(course => course.category === category);
    }
    
    if (level !== 'all') {
        filtered = filtered.filter(course => course.level === level);
    }
    
    // Apply sorting
    switch (sort) {
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            filtered.reverse();
            break;
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        default: // popular
            filtered.sort((a, b) => b.students - a.students);
    }
    
    // Update display
    const container = document.getElementById('allCourses');
    if (container) {
        if (filtered.length === 0) {
            container.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                    <h3 style="font-size: 24px; margin-bottom: 16px;">No courses found</h3>
                    <p style="color: var(--text-secondary);">Try adjusting your filters or search term</p>
                </div>
            `;
        } else {
            container.innerHTML = filtered.map((course, index) => 
                createCourseCard(course, index * 0.05)
            ).join('');
        }
    }
}

// Contact Form Submit
function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    alert(`Thank you for contacting us, ${data.name}!\n\nWe've received your message and will get back to you shortly at ${data.email}.`);
    
    e.target.reset();
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, observerOptions);

// Observe animated elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.course-card, .category-card, .instructor-card, .faq-item');
    animatedElements.forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
