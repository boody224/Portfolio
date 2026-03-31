// ===================================
// Custom Creative Cursor
// ===================================

class CustomCursor {
    constructor() {
        this.cursor = null;
        this.cursorDot = null;
        this.cursorPos = { x: 0, y: 0 };
        this.cursorDotPos = { x: 0, y: 0 };
        this.isHovering = false;
        this.trailEnabled = true;
        this.lastTrailTime = 0;
        
        this.init();
    }
    
    init() {
        // Check if mobile
        if (window.innerWidth <= 768) return;
        
        // Create cursor elements
        this.createCursor();
        
        // Add event listeners
        this.addEventListeners();
        
        // Start animation loop
        this.animate();
    }
    
    createCursor() {
        // Main cursor
        this.cursor = document.createElement('div');
        this.cursor.className = 'custom-cursor';
        document.body.appendChild(this.cursor);
        
        // Cursor dot
        this.cursorDot = document.createElement('div');
        this.cursorDot.className = 'custom-cursor-dot';
        document.body.appendChild(this.cursorDot);
    }
    
    addEventListeners() {
        // Mouse move
        document.addEventListener('mousemove', (e) => {
            this.cursorPos.x = e.clientX;
            this.cursorPos.y = e.clientY;
            
            // Trail effect
            if (this.trailEnabled) {
                this.createTrail(e.clientX, e.clientY);
            }
        });
        
        // Mouse down
        document.addEventListener('mousedown', () => {
            this.cursor.classList.add('click');
            this.cursorDot.classList.add('click');
            this.createRipple(this.cursorPos.x, this.cursorPos.y);
        });
        
        // Mouse up
        document.addEventListener('mouseup', () => {
            this.cursor.classList.remove('click');
            this.cursorDot.classList.remove('click');
        });
        
        // Hover effects for different elements
        this.addHoverEffects();
    }
    
    addHoverEffects() {
        // Links
        const links = document.querySelectorAll('a, .nav-link');
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                this.cursor.classList.add('link');
                this.cursorDot.classList.add('link');
                this.cursor.setAttribute('data-text', 'Click');
                this.cursor.classList.add('show-text');
            });
            
            link.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('link', 'show-text');
                this.cursorDot.classList.remove('link');
            });
        });
        
        // Buttons
        const buttons = document.querySelectorAll('button, .btn');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                this.cursor.classList.add('button', 'glow');
                this.cursorDot.classList.add('button');
            });
            
            button.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('button', 'glow');
                this.cursorDot.classList.remove('button');
            });
        });
        
        // Images
        const images = document.querySelectorAll('img');
        images.forEach(image => {
            image.addEventListener('mouseenter', () => {
                this.cursor.classList.add('image');
                this.cursor.setAttribute('data-text', 'View');
                this.cursor.classList.add('show-text');
            });
            
            image.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('image', 'show-text');
            });
        });
        
        // Cards
        const cards = document.querySelectorAll('.project-card, .skill-card, .interest-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover', 'pulse');
                this.cursorDot.classList.add('hover');
            });
            
            card.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover', 'pulse');
                this.cursorDot.classList.remove('hover');
            });
        });
        
        // Input fields
        const inputs = document.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('mouseenter', () => {
                this.cursor.classList.add('input');
                this.cursor.setAttribute('data-text', 'Type');
                this.cursor.classList.add('show-text');
            });
            
            input.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('input', 'show-text');
            });
            
            input.addEventListener('focus', () => {
                this.cursor.classList.add('text');
            });
            
            input.addEventListener('blur', () => {
                this.cursor.classList.remove('text');
            });
        });
        
        // Text selection
        document.addEventListener('selectstart', () => {
            this.cursor.classList.add('text');
        });
        
        document.addEventListener('mouseup', () => {
            setTimeout(() => {
                if (window.getSelection().toString().length === 0) {
                    this.cursor.classList.remove('text');
                }
            }, 100);
        });
    }
    
    createTrail(x, y) {
        const now = Date.now();
        // Increased throttle from 30ms to 200ms for better performance
        if (now - this.lastTrailTime < 200) return;
        
        const trail = document.createElement('div');
        trail.className = 'cursor-trail-particle';
        trail.style.left = x + 'px';
        trail.style.top = y + 'px';
        document.body.appendChild(trail);
        
        // Reduced lifetime from 600ms to 400ms
        setTimeout(() => trail.remove(), 400);
        this.lastTrailTime = now;
    }
    
    createRipple(x, y) {
        const ripple = document.createElement('div');
        ripple.className = 'cursor-ripple';
        ripple.style.left = (x - 10) + 'px';
        ripple.style.top = (y - 10) + 'px';
        document.body.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }
    
    animate() {
        // Smooth cursor movement with easing
        this.cursorPos.x += (this.cursorPos.x - parseFloat(this.cursor.style.left || 0)) * 0.1;
        this.cursorPos.y += (this.cursorPos.y - parseFloat(this.cursor.style.top || 0)) * 0.1;
        
        this.cursor.style.left = this.cursorPos.x + 'px';
        this.cursor.style.top = this.cursorPos.y + 'px';
        
        // Faster dot movement
        this.cursorDotPos.x += (this.cursorPos.x - parseFloat(this.cursorDot.style.left || 0)) * 0.3;
        this.cursorDotPos.y += (this.cursorPos.y - parseFloat(this.cursorDot.style.top || 0)) * 0.3;
        
        this.cursorDot.style.left = this.cursorDotPos.x + 'px';
        this.cursorDot.style.top = this.cursorDotPos.y + 'px';
        
        requestAnimationFrame(() => this.animate());
    }
    
    // Public methods
    enableTrail() {
        this.trailEnabled = true;
    }
    
    disableTrail() {
        this.trailEnabled = false;
    }
    
    showLoading() {
        this.cursor.classList.add('loading');
    }
    
    hideLoading() {
        this.cursor.classList.remove('loading');
    }
}

// Initialize cursor when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    if (window.innerWidth > 768) {
        const cursor = new CustomCursor();
        
        // Store in window for global access
        window.customCursor = cursor;
        
        console.log('%c✨ Custom Cursor Loaded!', 'color: #6366f1; font-size: 14px; font-weight: bold;');
    }
});

// Magnetic effect for special elements
document.addEventListener('DOMContentLoaded', () => {
    const magneticElements = document.querySelectorAll('.btn-primary, .social-link');
    
    magneticElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            element.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = '';
        });
    });
});
