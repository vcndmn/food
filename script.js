// Mobile Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Testimonials Slider
class TestimonialSlider {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.testimonial-card');
        this.dots = document.querySelectorAll('.dot');
        this.init();
    }

    init() {
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.goToSlide(index);
            });
        });

        // Auto-slide every 5 seconds
        setInterval(() => {
            this.nextSlide();
        }, 5000);
    }

    goToSlide(index) {
        // Remove active class from current slide and dot
        this.slides[this.currentSlide].classList.remove('active');
        this.dots[this.currentSlide].classList.remove('active');

        // Update current slide
        this.currentSlide = index;

        // Add active class to new slide and dot
        this.slides[this.currentSlide].classList.add('active');
        this.dots[this.currentSlide].classList.add('active');
    }

    nextSlide() {
        const nextIndex = (this.currentSlide + 1) % this.slides.length;
        this.goToSlide(nextIndex);
    }
}

// Initialize testimonial slider
document.addEventListener('DOMContentLoaded', () => {
    new TestimonialSlider();
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.dish-card, .story-text, .story-image');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && heroContent) {
        const rate = scrolled * -0.5;
        heroContent.style.transform = `translateY(${rate}px)`;
    }
});

// Dish card hover effects
document.querySelectorAll('.dish-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Button ripple effect
function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');

    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }

    button.appendChild(circle);
}

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', createRipple);
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple 600ms linear;
        pointer-events: none;
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Animate hero elements
    const heroElements = document.querySelectorAll('.title-line, .hero-subtitle, .hero-buttons');
    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// Touch gestures for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next testimonial
            const slider = new TestimonialSlider();
            slider.nextSlide();
        } else {
            // Swipe right - previous testimonial
            const slider = new TestimonialSlider();
            const prevIndex = slider.currentSlide === 0 ? 
                slider.slides.length - 1 : slider.currentSlide - 1;
            slider.goToSlide(prevIndex);
        }
    }
}

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(() => {
    // Navbar background change
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
    
    // Parallax effect
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && heroContent) {
        const rate = scrolled * -0.5;
        heroContent.style.transform = `translateY(${rate}px)`;
    }
}, 16)); // ~60fps

// Add loading state
document.addEventListener('DOMContentLoaded', () => {
    // Add loading class to body
    document.body.classList.add('loading');
    
    // Remove loading class after everything is loaded
    setTimeout(() => {
        document.body.classList.remove('loading');
        document.body.classList.add('loaded');
    }, 1000);
});

// Add loading styles
const loadingStyle = document.createElement('style');
loadingStyle.textContent = `
    .loading {
        overflow: hidden;
    }
    
    .loading::before {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: var(--white);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .loading::after {
        content: '';
        position: fixed;
        top: 50%;
        left: 50%;
        width: 50px;
        height: 50px;
        margin: -25px 0 0 -25px;
        border: 3px solid var(--primary-color);
        border-top: 3px solid transparent;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        z-index: 10000;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    .loaded .loading::before,
    .loaded .loading::after {
        display: none;
    }
`;
document.head.appendChild(loadingStyle);

// Image robustness: lazy-load, referrer policy, and smart fallbacks per dish/category
document.addEventListener('DOMContentLoaded', () => {
    const keywordFromAlt = (altText) => {
        const alt = (altText || '').toLowerCase();
        if (alt.includes('carbonara') || alt.includes('pasta')) return 'pasta';
        if (alt.includes('wagyu') || alt.includes('ribeye') || alt.includes('steak')) return 'steak';
        if (alt.includes('lobster') || alt.includes('risotto') || alt.includes('seafood')) return 'seafood';
        if (alt.includes('arancini')) return 'arancini';
        if (alt.includes('bisque')) return 'lobster bisque';
        if (alt.includes('burrata') || alt.includes('caprese')) return 'burrata';
        if (alt.includes('oyster')) return 'oysters';
        if (alt.includes('tartare')) return 'tuna tartare';
        if (alt.includes('duck')) return 'duck confit';
        if (alt.includes('salmon')) return 'salmon';
        if (alt.includes('lamb')) return 'rack of lamb';
        if (alt.includes('soufflé') || alt.includes('souffle') || alt.includes('lava')) return 'chocolate dessert';
        if (alt.includes('tiramisu')) return 'tiramisu';
        if (alt.includes('brûlée') || alt.includes('brulee')) return 'creme brulee';
        if (alt.includes('cheesecake')) return 'cheesecake';
        if (alt.includes('wine')) return 'wine';
        if (alt.includes('cocktail')) return 'cocktail';
        if (alt.includes('beer')) return 'craft beer';
        if (alt.includes('juice')) return 'fresh juice';
        if (alt.includes('coffee') || alt.includes('tea')) return 'coffee';
        return 'gourmet food';
    };

    const buildUnsplashFallback = (keyword, attempt) => {
        const w = 600; const h = 400; // Consistent card size
        const sig = attempt || Math.floor(Math.random() * 10000);
        // Use Source Unsplash keyword endpoint for guaranteed image
        return `https://source.unsplash.com/${w}x${h}/?${encodeURIComponent(keyword)}&sig=${sig}`;
    };

    const assignImageAttributes = (img) => {
        if (!img.getAttribute('loading')) img.setAttribute('loading', 'lazy');
        if (!img.getAttribute('decoding')) img.setAttribute('decoding', 'async');
        if (!img.getAttribute('referrerpolicy')) img.setAttribute('referrerpolicy', 'no-referrer');
        // Ensure object-fit stays applied in case inline styles override
        img.style.objectFit = img.style.objectFit || 'cover';
        img.style.width = img.style.width || '100%';
        img.style.height = img.style.height || '100%';
    };

    const ensureImageSrc = (img) => {
        if (!img || img.dataset.fallbackHandled === 'true') return;
        img.dataset.fallbackHandled = 'true';

        assignImageAttributes(img);

        // Attach robust error handler with retries
        img.dataset.fallbackAttempts = '0';
        img.addEventListener('error', () => {
            const attempts = parseInt(img.dataset.fallbackAttempts || '0', 10);
            if (attempts > 3) {
                // Final generic fallback
                img.style.display = 'block';
                img.src = buildUnsplashFallback('gourmet food', attempts + 1);
                return;
            }
            const keyword = keywordFromAlt(img.getAttribute('alt'));
            img.dataset.fallbackAttempts = String(attempts + 1);
            img.style.display = 'block';
            img.src = buildUnsplashFallback(keyword, attempts + 1);
        });

        // If src is empty or broken initially, seed with keyword fallback immediately
        const src = img.getAttribute('src');
        if (!src || src.trim() === '') {
            const keyword = keywordFromAlt(img.getAttribute('alt'));
            img.src = buildUnsplashFallback(keyword, 1);
        }
    };

    document.querySelectorAll('img').forEach(ensureImageSrc);
});

// Accessibility improvements
document.addEventListener('keydown', (e) => {
    // ESC key closes mobile menu
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// Focus management for mobile menu
navToggle.addEventListener('click', () => {
    if (navMenu.classList.contains('active')) {
        // Focus first menu item when opening
        const firstLink = navMenu.querySelector('.nav-link');
        if (firstLink) {
            firstLink.focus();
        }
    }
});

// Add skip link for accessibility
const skipLink = document.createElement('a');
skipLink.href = '#main-content';
skipLink.textContent = 'Skip to main content';
skipLink.className = 'skip-link';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 6px;
    background: var(--primary-color);
    color: var(--text-dark);
    padding: 8px;
    text-decoration: none;
    border-radius: 4px;
    z-index: 10000;
    transition: top 0.3s;
`;

skipLink.addEventListener('focus', () => {
    skipLink.style.top = '6px';
});

skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
});

document.body.insertBefore(skipLink, document.body.firstChild);

// Add main content ID
const hero = document.querySelector('.hero');
if (hero) {
    hero.id = 'main-content';
}
