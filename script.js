// Mock Data
const mockData = {
    personalInfo: {
        name: "איתן - Eitan",
        title: "מתחנת ברמה גבוהה",
        email: "Eitangamess22@gmail.com",
        phone: "+1 (555) 123-4567",
        location: "ישראל, IL",
        bio: "מתכנת עם הרבה מידע וניסיון"
    },

    skills: [
        { name: "Node.js", level: 85, category: "שרת אחורי" },
        { name: "Multithreading", level: 78, category: "שרת אחורי" },
        { name: "Python", level: 88, category: "שרת אחורי" },
        { name: "JavaScript", level: 92, category: "שפת תכנות" },
        { name: "CSS", level: 87, category: "שפת תכנות" },
        { name: "Html", level: 97, category: "שפת תכנות" },
        { name: "C#", level: 77, category: "שפת תכנות" },
        { name: "Java", level: 87, category: "שפת תכנות" },
        { name: "AWS", level: 68, category: "ענן" },
        { name: "MySQL", level: 75, category: "ענן" },
        { name: "Redis", level: 78, category: "ענן" },
        { name: "GitHub", level: 88, category: "כלים" },
        { name: "NMS", level: 78, category: "כלים" },
        { name: "Packets", level: 80, category: "כלים" },   
        { name: "Git", level: 81, category: "כלים" }
    ],

    projects: [
        {
            id: 1,
            title: "שרת המיינקראפט IsraLand",
            description: "שרת מיינקראפט ומשחקים כמו סקיי מיינס ועוד",
            image: "logo.png",
            technologies: [ "JAVA", "JS", "PaperMC"],
            youtubeUrl: "https://www.youtube.com/@MineCains",
            status: "בתהליך"
        },
                {
            id: 4,
            title: "Plugin למיינקראפט",
            description: "Plugin למיינקראפט שמוסיף פיצ'רים חדשים לשרת ",
            image: "EG Plugin.png",
            technologies: [ "JAVA", "Kotlin", "PaperMC"],
            liveUrl: "https://eitan559.github.io/eg_plugin",
            status: "בתהליך"
        },
        {
            id: 2,
            title: "Dizi - משחק תרגול לילדים",
            description: "משחק תרגול לידים של צבעים וצורות",
            image: "Logo.jpg",
            technologies: [ "HTML", "CSS", "JS"],
            githubUrl: "https://github.com/eitan559/Dizi-home",
            liveUrl: "https://eitan559.github.io/Dizi-home/",
            status: "גמור"
        },
        {
            id: 3,
            title: "משחק סימולציה של טיסה",
            description: "משחק סימולצית טיסה עם AI PHYSICS שעשה את הטיסה ריאליסטית יותר",
            image: "RBX LOGO.png",
            technologies: ["Code", "Lua", "Roblox Studio"],
            liveUrl: "https://example.com",
            status: "בתהליך"
        }
    ]
};

// Typing Animation
class TypingAnimation {
    constructor(element, texts, speed = 100) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.currentTextIndex = 0;
        this.currentCharIndex = 0;
        this.isDeleting = false;
        this.start();
    }

    start() {
        this.type();
    }

    type() {
        const currentText = this.texts[this.currentTextIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.currentCharIndex - 1);
            this.currentCharIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.currentCharIndex + 1);
            this.currentCharIndex++;
        }

        let typeSpeed = this.isDeleting ? this.speed / 2 : this.speed;

        if (!this.isDeleting && this.currentCharIndex === currentText.length) {
            typeSpeed = 1500;
            this.isDeleting = true;
        } else if (this.isDeleting && this.currentCharIndex === 0) {
            this.isDeleting = false;
            this.currentTextIndex = (this.currentTextIndex + 1) % this.texts.length;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// Particle System
class ParticleSystem {
    constructor(container, count = 20) {
        this.container = container;
        this.count = count;
        this.particles = [];
        this.init();
    }

    init() {
        for (let i = 0; i < this.count; i++) {
            this.createParticle();
        }
    }

    createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDuration = (2 + Math.random() * 3) + 's';
        particle.style.animationDelay = Math.random() * 2 + 's';
        this.container.appendChild(particle);
        this.particles.push(particle);
    }
}

// Intersection Observer for animations
class ScrollAnimator {
    constructor() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    
                    // Animate skill bars
                    if (entry.target.classList.contains('skill-progress-bar')) {
                        const level = entry.target.dataset.level;
                        setTimeout(() => {
                            entry.target.style.width = level + '%';
                        }, 200);
                    }
                }
            });
        }, { threshold: 0.1 });
    }

    observe(elements) {
        elements.forEach(el => this.observer.observe(el));
    }
}

// Navigation functionality
class Navigation {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.navToggle = document.getElementById('navToggle');
        this.navMenu = document.getElementById('navMenu');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.init();
    }

    init() {
        // Scroll effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
        });

        // Mobile menu toggle
        this.navToggle.addEventListener('click', () => {
            this.navMenu.classList.toggle('active');
            this.navToggle.classList.toggle('active');
        });

        // Smooth scrolling
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth'
                    });
                }

                // Close mobile menu
                this.navMenu.classList.remove('active');
                this.navToggle.classList.remove('active');
            });
        });
    }
}

// Skills renderer
function renderSkills() {
    const skillsGrid = document.getElementById('skillsGrid');
    const categories = {};
    
    // Group skills by category
    mockData.skills.forEach(skill => {
        if (!categories[skill.category]) {
            categories[skill.category] = [];
        }
        categories[skill.category].push(skill);
    });

    // Category colors and icons
    const categoryConfig = {
        'שרת אחורי': { color: 'emerald', icon: 'code' },
        'שפת תכנות': { color: 'orange', icon: 'code' },
        'ענן': { color: 'blue', icon: 'cloud' },
        'כלים': { color: 'green', icon: 'tool' }
    };

    skillsGrid.innerHTML = Object.entries(categories).map(([category, skills]) => {
        const config = categoryConfig[category] || { color: 'blue', icon: 'code' };
        
        return `
            <div class="skill-category">
                <div class="category-header">
                    <div class="category-icon ${config.color}">
                        ${getIconSVG(config.icon)}
                    </div>
                    <h3 class="category-title">${category}</h3>
                </div>
                <div class="skills-list">
                    ${skills.map(skill => `
                        <div class="skill-item">
                            <div class="skill-header">
                                <span class="skill-name">${skill.name}</span>
                                <span class="skill-badge">${skill.level}%</span>
                            </div>
                            <div class="skill-progress">
                                <div class="skill-progress-bar" data-level="${skill.level}"></div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }).join('');
}

// Projects renderer
function renderProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    
    projectsGrid.innerHTML = mockData.projects.map(project => `
        <div class="project-card">
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}">
                <div class="project-overlay">
                    <a href="${project.githubUrl}" class="btn btn-secondary" style="background: rgba(255,255,255,0.9); color: #374151;">
                        ${getIconSVG('github')} Code
                    </a>
                    <a href="${project.liveUrl}" class="btn btn-primary" style="background: rgba(5,150,105,0.9);">
                        ${getIconSVG('external')} Demo
                    </a>
                </div>
                <div class="status-badge ${project.status.toLowerCase().replace(' ', '-')}">
                    ${getIconSVG('calendar')}
                    ${project.status}
                </div>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="tech-tags">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="project-actions">
                    <div class="project-links">
                        <a href="${project.githubUrl}" class="project-link">${getIconSVG('github')}</a>
                        <a href="${project.liveUrl}" class="project-link">${getIconSVG('external')}</a>
                    </div>
                    <a href="#" class="learn-more">
                        Learn More ${getIconSVG('arrow-right')}
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

// Contact form handler
function handleContactForm() {
    const form = document.getElementById('contactForm');
    const toast = document.getElementById('toast');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show toast
        toast.classList.add('show');
        
        // Reset form
        form.reset();
        
        // Hide toast after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    });
}

// Helper function to get SVG icons
function getIconSVG(iconName) {
    const icons = {
        code: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16,18 22,12 16,6"/><polyline points="8,6 2,12 8,18"/></svg>',
        database: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="m3 5v14c0 3 4 6 9 6s9-3 9-6V5"/></svg>',
        cloud: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
        tool: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
        github: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
        external: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>',
        calendar: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
        'arrow-right': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>'
    };
    
    return icons[iconName] || '';
}

// Scroll to section function
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize typing animation
    const typingElement = document.getElementById('typingText');
    const typingTexts = ['מתחנת ברמה גבוהה', 'יוצר עיצובים', 'פותר בעיות', 'ויוצר אנימציות'];
    new TypingAnimation(typingElement, typingTexts);

    // Initialize particles
    const particlesContainer = document.getElementById('particles');
    new ParticleSystem(particlesContainer);

    // Initialize navigation
    new Navigation();

    // Initialize scroll animator
    const scrollAnimator = new ScrollAnimator();
    const animatedElements = document.querySelectorAll('.skill-category, .project-card, .stat-card, .contact-method');
    const skillBars = document.querySelectorAll('.skill-progress-bar');
    
    scrollAnimator.observe([...animatedElements, ...skillBars]);

    // Render dynamic content
    renderSkills();
    renderProjects();

    // Initialize contact form
    handleContactForm();

    // Add parallax effect to floating shapes
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const shapes = document.querySelectorAll('.floating-shape');
        
        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 0.1;
            shape.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // Add stagger animation delays to elements
    document.querySelectorAll('.skill-category').forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });

    document.querySelectorAll('.project-card').forEach((el, index) => {
        el.style.animationDelay = `${index * 0.2}s`;
    });
});

// Make scrollToSection globally available
window.scrollToSection = scrollToSection;
