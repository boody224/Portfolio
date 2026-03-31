// ===================================
// Optimized Floating Code Symbols (Reduced)
// ===================================
function createFloatingSymbols() {
    const symbols = ['</', '/>', '{ }', '[ ]', '=>', '$', '#'];
    const container = document.createElement('div');
    container.className = 'floating-code-symbols';
    document.body.appendChild(container);

    // Further reduced from 10 to 5 for better performance
    for (let i = 0; i < 5; i++) {
        const symbol = document.createElement('span');
        symbol.className = 'code-symbol';
        symbol.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        symbol.style.left = Math.random() * 100 + '%';
        symbol.style.animationDelay = Math.random() * 5 + 's';
        symbol.style.animationDuration = (Math.random() * 10 + 15) + 's';
        symbol.style.fontSize = (Math.random() * 15 + 12) + 'px';
        container.appendChild(symbol);
    }
}

// ===================================
// Optimized Binary Rain (Disabled by default)
// ===================================
function createBinaryRain() {
    // Disabled for performance - can be enabled manually
    return;
}

// ===================================
// Optimized Cursor Trail (Disabled for performance)
// ===================================
function createCursorTrail() {
    // Disabled - cursor.js handles trail with better throttling
    return;
}

// ===================================
// Optimized Particle Burst (Reduced particles & throttled)
// ===================================
function createParticleBurst() {
    let lastClickTime = 0;
    document.addEventListener('click', (e) => {
        const now = Date.now();
        // Throttle clicks to max 1 per 300ms
        if (now - lastClickTime < 300) return;
        lastClickTime = now;
        
        const colors = ['#6366f1', '#8b5cf6', '#fbbf24'];
        // Reduced from 8 to 5
        for (let i = 0; i < 5; i++) {
            const particle = document.createElement('div');
            particle.className = 'click-particle';
            particle.style.left = e.clientX + 'px';
            particle.style.top = e.clientY + 'px';
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            const angle = (Math.PI * 2 * i) / 5;
            const velocity = 80;
            particle.style.setProperty('--tx', Math.cos(angle) * velocity + 'px');
            particle.style.setProperty('--ty', Math.sin(angle) * velocity + 'px');
            
            document.body.appendChild(particle);
            setTimeout(() => particle.remove(), 800);
        }
    });
}

// ===================================
// Typing Effect for Hero
// ===================================
function typeWriter(element, texts, speed = 100) {
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            element.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            element.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? speed / 2 : speed;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

// ===================================
// Optimized Glitch Effect (Throttled)
// ===================================
function addGlitchEffect() {
    const cards = document.querySelectorAll('.project-card, .skill-card');
    
    cards.forEach(card => {
        let isAnimating = false;
        card.addEventListener('mouseenter', function() {
            if (isAnimating) return;
            isAnimating = true;
            
            this.style.animation = 'glitch 0.3s';
            setTimeout(() => {
                this.style.animation = '';
                isAnimating = false;
            }, 300);
        });
    });
}

// ===================================
// Initialize Optimized Effects
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    createFloatingSymbols();
    // createBinaryRain(); // Disabled for performance
    // createCursorTrail(); // Disabled - handled by cursor.js
    createParticleBurst();
    addGlitchEffect();

    console.log('%c🚀 Optimized Animations Loaded!', 'color: #6366f1; font-size: 20px; font-weight: bold;');
});


// ===================================
// Optimized Random Code Particles (Disabled)
// ===================================
function createCodeParticles() {
    // Disabled for performance
    return;
}

// ===================================
// Optimized Scroll Reveal Animation (Single Observer)
// ===================================
function scrollReveal() {
    const animations = [
        'animate-flip-in-x',
        'animate-flip-in-y',
        'animate-zoom-in-down',
        'animate-zoom-in-up',
        'animate-roll-in',
        'animate-light-speed-in',
        'animate-rubber-band',
        'animate-jello',
        'animate-wobble',
        'animate-tada',
        'animate-swing-in'
    ];
    
    const reveals = document.querySelectorAll('.project-card, .skill-card, .interest-card, .bio-card');
    
    // Single observer for all elements
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const randomAnimation = animations[Math.floor(Math.random() * animations.length)];
                entry.target.classList.add(randomAnimation);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '50px' // Start animation slightly before element is visible
    });
    
    reveals.forEach(el => observer.observe(el));
}

// ===================================
// Button Click Animation with Different Effects
// ===================================
function addButtonAnimations() {
    const buttons = document.querySelectorAll('.btn');
    const effects = ['animate-rubber-band', 'animate-jello', 'animate-tada', 'animate-wobble'];
    
    buttons.forEach((btn, index) => {
        btn.addEventListener('click', function(e) {
            const effect = effects[index % effects.length];
            this.classList.add(effect);
            setTimeout(() => {
                this.classList.remove(effect);
            }, 1000);
        });
    });
}

// ===================================
// Navbar Logo Animation with Different Effects
// ===================================
function animateNavbarLogo() {
    const logo = document.querySelector('.navbar-logo');
    const effects = ['animate-rotate-in', 'animate-flip-in-y', 'animate-wobble', 'animate-jello'];
    let effectIndex = 0;
    
    if (logo) {
        logo.addEventListener('mouseenter', function() {
            const effect = effects[effectIndex % effects.length];
            this.classList.add(effect);
            effectIndex++;
            setTimeout(() => {
                this.classList.remove(effect);
            }, 1000);
        });
    }
}

// ===================================
// Social Links Hover Effect with Different Animations
// ===================================
function animateSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    const effects = ['animate-bounce-in', 'animate-swing-in', 'animate-tada', 'animate-rubber-band'];
    
    socialLinks.forEach((link, index) => {
        link.addEventListener('mouseenter', function() {
            const effect = effects[index % effects.length];
            this.classList.add(effect);
        });
        
        link.addEventListener('mouseleave', function() {
            effects.forEach(effect => this.classList.remove(effect));
        });
    });
}

// ===================================
// Project Cards Different Flip Effects
// ===================================
function addProjectCardFlip() {
    const projectCards = document.querySelectorAll('.project-card');
    const effects = ['animate-flip-in-x', 'animate-flip-in-y', 'animate-roll-in', 'animate-swing-in'];
    
    projectCards.forEach((card, index) => {
        card.addEventListener('dblclick', function() {
            const effect = effects[index % effects.length];
            this.classList.add(effect);
            setTimeout(() => {
                this.classList.remove(effect);
            }, 1000);
        });
    });
}

// ===================================
// Theme Toggle Animation with Random Effect
// ===================================
function animateThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const effects = ['animate-rotate-in', 'animate-flip-in-x', 'animate-swing-in', 'animate-wobble'];
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const randomEffect = effects[Math.floor(Math.random() * effects.length)];
            this.classList.add(randomEffect);
            setTimeout(() => {
                this.classList.remove(randomEffect);
            }, 1000);
        });
    }
}

// ===================================
// Back to Top Button with Random Animation
// ===================================
function animateBackToTop() {
    const backToTop = document.getElementById('backToTop');
    const effects = ['animate-zoom-in-up', 'animate-bounce-in', 'animate-tada', 'animate-rubber-band'];
    
    if (backToTop) {
        backToTop.addEventListener('click', function() {
            const randomEffect = effects[Math.floor(Math.random() * effects.length)];
            this.classList.add(randomEffect);
            setTimeout(() => {
                this.classList.remove(randomEffect);
            }, 800);
        });
    }
}

// ===================================
// Initialize Additional Animations
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    createCodeParticles();
    scrollReveal();
    addButtonAnimations();
    animateNavbarLogo();
    animateSocialLinks();
    addProjectCardFlip();
    animateThemeToggle();
    animateBackToTop();
    
    console.log('%c✨ All animations loaded successfully!', 'color: #8b5cf6; font-size: 14px; font-weight: bold;');
});

// ===================================
// Easter Egg: Konami Code
// ===================================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        document.body.style.animation = 'rainbow 3s linear infinite';
        alert('🎉 Easter Egg Activated! You found the secret code!');
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 10000);
    }
});

// Rainbow animation for easter egg
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);


// ===================================
// Optimized Skill Cards (Merged with main scroll reveal)
// ===================================
function animateSkillCards() {
    // Merged with scrollReveal() for better performance
    return;
}

// ===================================
// Optimized Featured Projects (Merged with main scroll reveal)
// ===================================
function animateFeaturedProjects() {
    // Merged with scrollReveal() for better performance
    return;
}

// ===================================
// Optimized Interest Cards (Merged with main scroll reveal)
// ===================================
function animateInterestCards() {
    // Merged with scrollReveal() for better performance
    return;
}

// ===================================
// Contact Form Fields Animation
// ===================================
function animateContactForm() {
    const formFields = document.querySelectorAll('.form-control');
    
    formFields.forEach((field, index) => {
        field.addEventListener('focus', function() {
            this.classList.add('animate-jello');
            setTimeout(() => {
                this.classList.remove('animate-jello');
            }, 1000);
        });
    });
}

// ===================================
// Navbar Items Staggered Animation on Load
// ===================================
function animateNavbarItems() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('animate-slide-up');
        }, index * 100);
    });
}

// ===================================
// CTA Section Animation
// ===================================
function animateCTASection() {
    const ctaSection = document.querySelector('.cta-section');
    
    if (ctaSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const heading = ctaSection.querySelector('h2');
                    const paragraph = ctaSection.querySelector('p');
                    const buttons = ctaSection.querySelectorAll('.btn');
                    
                    if (heading) heading.classList.add('animate-zoom-in-down');
                    if (paragraph) {
                        setTimeout(() => {
                            paragraph.classList.add('animate-fade-in-left');
                        }, 300);
                    }
                    buttons.forEach((btn, index) => {
                        setTimeout(() => {
                            btn.classList.add('animate-bounce-in');
                        }, 600 + (index * 200));
                    });
                    
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.3
        });
        
        observer.observe(ctaSection);
    }
}

// ===================================
// Initialize All Diverse Animations (Optimized)
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    // Use single Intersection Observer for better performance
    scrollReveal(); // Handles all cards now
    // animateSkillCards(); // Merged into scrollReveal
    // animateFeaturedProjects(); // Merged into scrollReveal
    // animateInterestCards(); // Merged into scrollReveal
    animateContactForm();
    // animateNavbarItems(); // Disabled for performance
    animateCTASection();
    
    console.log('%c🎨 Optimized Diverse Animations Loaded!', 'color: #fbbf24; font-size: 16px; font-weight: bold;');
});
