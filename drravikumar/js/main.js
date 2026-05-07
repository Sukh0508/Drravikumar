// Preloader
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    setTimeout(() => {
        preloader.classList.add('fade-out');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }, 1500);
});

// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

if (cursorDot && cursorOutline) {
    let mouseX = 0;
    let mouseY = 0;
    let outlineScale = 1;
    let isVisible = false;
    
    const updateCursor = () => {
        if (isVisible) {
            cursorDot.style.opacity = '1';
            cursorOutline.style.opacity = '1';
            cursorDot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
            cursorOutline.style.transform = `translate(${mouseX - 20}px, ${mouseY - 20}px) scale(${outlineScale})`;
        } else {
            cursorDot.style.opacity = '0';
            cursorOutline.style.opacity = '0';
        }
        requestAnimationFrame(updateCursor);
    };
    
    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        isVisible = true;
    });
    
    window.addEventListener('mouseleave', () => {
        isVisible = false;
    });
    
    updateCursor();
    
    // Hover effect for interactive elements
    const updateInteractiveElements = () => {
        const interactiveElements = document.querySelectorAll('a, button, .service-card, .btn-primary, .btn-secondary, .nav-link, .stat-card, .faq-question');
        
        interactiveElements.forEach(el => {
            // Remove existing listeners to avoid duplicates
            el.removeEventListener('mouseenter', cursorEnter);
            el.removeEventListener('mouseleave', cursorLeave);
            
            el.addEventListener('mouseenter', cursorEnter);
            el.addEventListener('mouseleave', cursorLeave);
        });
    };

    function cursorEnter() {
        outlineScale = 1.5;
        cursorOutline.style.borderColor = 'var(--secondary)';
        cursorDot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px) scale(2)`;
        cursorDot.style.background = 'var(--secondary)';
    }

    function cursorLeave() {
        outlineScale = 1;
        cursorOutline.style.borderColor = 'var(--primary-light)';
        cursorDot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px) scale(1)`;
        cursorDot.style.background = 'var(--primary)';
    }

    document.addEventListener('DOMContentLoaded', updateInteractiveElements);
    // Also run on window load to catch everything
    window.addEventListener('load', updateInteractiveElements);
}

// Navigation Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const backToTop = document.querySelector('.back-to-top');
    
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
        backToTop.classList.add('active');
    } else {
        navbar.classList.remove('scrolled');
        backToTop.classList.remove('active');
    }
});

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Animate hamburger
        const spans = menuToggle.querySelectorAll('span');
        if (menuToggle.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
    
    // Close menu when clicking on link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
            const spans = menuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close other FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item !== faqItem) {
                item.classList.remove('active');
            }
        });
        
        // Toggle current
        faqItem.classList.toggle('active');
    });
});

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements with reveal classes
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });
});

// Number Counter Animation
const animateCounter = (counter) => {
    const text = counter.innerText;
    const target = parseInt(text.replace(/[^0-9]/g, ''));
    const suffix = text.replace(/[0-9]/g, '');
    
    if (isNaN(target)) return;
    
    let current = 0;
    const duration = 2000;
    const steps = 50;
    const increment = target / steps;
    const stepTime = duration / steps;
    
    const updateCounter = () => {
        if (current < target) {
            current += increment;
            counter.innerText = Math.ceil(current) + suffix;
            setTimeout(updateCounter, stepTime);
        } else {
            counter.innerText = target + suffix;
        }
    };
    updateCounter();
};

// Trigger counter when in view
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(counter => {
    counterObserver.observe(counter);
});

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Back to Top
const backToTop = document.querySelector('.back-to-top');
if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Parallax Effect for Hero
window.addEventListener('scroll', () => {
    if (window.innerWidth > 1024) {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroVisual = document.querySelector('.hero-visual');
        if (hero) {
            // Apply a subtle parallax to the background instead of the whole section
            hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
        }
        if (heroVisual) {
            // Move the visual element slightly for depth
            heroVisual.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    }
});

// Floating Animation for Shapes
const floatingShapes = document.querySelectorAll('.floating-shape');
floatingShapes.forEach((shape, index) => {
    shape.style.animation = `float ${6 + index * 2}s ease-in-out infinite`;
    shape.style.animationDelay = `${index * 1}s`;
});

// Image Loading Animation
document.querySelectorAll('img').forEach(img => {
    if (img.complete) {
        img.style.opacity = '1';
    } else {
        img.addEventListener('load', () => {
            img.style.opacity = '1';
        });
        img.style.opacity = '0';
    }
    img.style.transition = 'opacity 0.5s ease';
});

// Add loading animation for page transitions
window.addEventListener('beforeunload', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.display = 'flex';
    }
});

// Dynamic Year in Footer
const yearElement = document.querySelector('.footer-bottom p');
if (yearElement) {
    yearElement.innerHTML = `&copy; ${new Date().getFullYear()} Dr. Ravi Kumar. All rights reserved.`;
}

// Initialize AOS-like animations on load
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Prevent flash of unstyled content
document.documentElement.style.opacity = '1';