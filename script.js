/* ================================================
   MODERN EDUCATIONAL PRESENTATION WEBSITE
   Mathematics Coding Assignment - JavaScript
   ================================================ */

// ============== PASSWORD PROTECTION ==============
const CORRECT_PASSWORD = "Elite9";

/**
 * Check if the entered password is correct
 */
function checkPassword() {
    const passwordInput = document.getElementById('passwordInput');
    const password = passwordInput.value;
    
    if (password === CORRECT_PASSWORD) {
        const modal = document.getElementById('passwordModal');
        modal.classList.add('hidden');
        document.body.classList.remove('password-locked');
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
        initializeAllFeatures();
    } else {
        // Show error message
        let errorMsg = document.querySelector('.password-error');
        if (!errorMsg) {
            errorMsg = document.createElement('p');
            errorMsg.className = 'password-error';
            passwordInput.parentNode.insertBefore(errorMsg, passwordInput.nextSibling);
        }
        errorMsg.textContent = 'Incorrect password. Try again!';
        passwordInput.value = '';
        passwordInput.focus();
        
        // Remove error message after 3 seconds
        setTimeout(() => {
            if (errorMsg) errorMsg.remove();
        }, 3000);
    }
}

/**
 * Allow Enter key to submit password
 */
document.addEventListener('DOMContentLoaded', function() {
    document.body.classList.add('password-locked');
    const passwordInput = document.getElementById('passwordInput');
    if (passwordInput) {
        passwordInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                checkPassword();
            }
        });
        passwordInput.focus();
    }
});

/**
 * Initialize all features after password is entered
 */
function initializeAllFeatures() {
    initializeAnimations();
    initializeToggleButtons();
    initializeScrollReveal();
    setupFibonacciAnimation();
}

// ============== INITIALIZATION FUNCTIONS ==============

/**
 * Initialize all animations
 */
function initializeAnimations() {
    animateTitle();
}

/**
 * Initialize toggle buttons for code and output sections
 */
function initializeToggleButtons() {
    const toggleButtons = document.querySelectorAll('.toggle-btn');

    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const targetElement = document.getElementById(targetId);

            // Toggle active state
            this.classList.toggle('active');

            // Toggle visibility
            if (targetElement) {
                targetElement.classList.toggle('active');
            }
        });
    });
}

/**
 * Scroll reveal animation for elements
 */
function initializeScrollReveal() {
    const revealElements = document.querySelectorAll('.fade-in-up, .glass-card');

    // Create intersection observer for scroll reveal
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(40px)';
        element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        revealObserver.observe(element);
    });
}

// ============== TITLE ANIMATION ==============

/**
 * Animate the main title with typing effect and glow
 */
function animateTitle() {
    const titleElement = document.querySelector('.main-title');
    if (!titleElement) return;

    const originalText = titleElement.textContent;
    titleElement.textContent = '';
    titleElement.style.opacity = '0';

    // Fade in the title
    setTimeout(() => {
        titleElement.style.transition = 'opacity 0.3s ease-out';
        titleElement.style.opacity = '1';
        titleElement.textContent = originalText;
    }, 100);
}

// ============== FIBONACCI ANIMATION ==============

/**
 * Setup Fibonacci number animation with staggered appearance
 */
function setupFibonacciAnimation() {
    const fibNumbers = document.querySelectorAll('.fib-number');

    // Trigger animation on scroll
    const fibObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Reset and restart animation
                fibNumbers.forEach(num => {
                    num.style.animation = 'none';
                    num.offsetHeight; // Trigger reflow
                    num.style.animation = '';
                });
                fibObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    // Observe the first fibonacci number
    if (fibNumbers.length > 0) {
        fibObserver.observe(fibNumbers[0]);
    }
}

// ============== SMOOTH SCROLL ==============

/**
 * Smooth scroll to sections on click
 */
document.addEventListener('click', function(event) {
    // Handle scroll indicator clicks
    if (event.target.closest('.scroll-indicator')) {
        const nextSection = document.querySelector('.section-1');
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// ============== KEYBOARD SHORTCUTS ==============

/**
 * Add keyboard support for toggling code/output sections
 */
document.addEventListener('keydown', function(event) {
    // Press 'C' to toggle code sections
    if (event.key === 'c' || event.key === 'C') {
        const codeToggles = document.querySelectorAll('.code-toggle-btn');
        codeToggles.forEach(btn => {
            if (!btn.classList.contains('active')) {
                btn.click();
            }
        });
    }

    // Press 'O' to toggle output sections
    if (event.key === 'o' || event.key === 'O') {
        const outputToggles = document.querySelectorAll('.output-toggle-btn');
        outputToggles.forEach(btn => {
            if (!btn.classList.contains('active')) {
                btn.click();
            }
        });
    }
});

// ============== SCROLL EFFECTS ==============

/**
 * Add parallax effect to header on scroll (desktop only)
 */
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const scrolled = window.pageYOffset;
    const isMobile = window.innerWidth < 768;

    // Parallax effect - disabled on mobile for performance
    if (header && !isMobile) {
        header.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ============== RESPONSIVE ADJUSTMENTS ==============

/**
 * Adjust layout for touch devices
 */
function setupTouchOptimizations() {
    const isTouchDevice = () => {
        return (('ontouchstart' in window) ||
                (navigator.maxTouchPoints > 0) ||
                (navigator.msMaxTouchPoints > 0));
    };

    if (isTouchDevice()) {
        // Add class to body for touch-specific styling
        document.body.classList.add('touch-device');

        // Adjust button spacing for touch
        const buttons = document.querySelectorAll('button');
        buttons.forEach(btn => {
            btn.style.minHeight = '50px'; // Larger touch target size for mobile
            btn.style.minWidth = '50px';
        });

        // Disable hover effects and use active states instead
        const hoverElements = document.querySelectorAll('.glass-card, .fib-number, .toggle-btn');
        hoverElements.forEach(elem => {
            elem.style.touchAction = 'manipulation';
        });
    }
}

// Call touch optimization
setupTouchOptimizations();

// ============== PERFORMANCE OPTIMIZATION ==============

/**
 * Debounce function for scroll events
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function for scroll events
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============== UTILITY FUNCTIONS ==============

/**
 * Log section visibility for debugging
 */
function logSectionVisibility() {
    const sections = document.querySelectorAll('.section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                console.log(`Section visible: ${entry.target.className}`);
            }
        });
    });

    sections.forEach(section => observer.observe(section));
}

// Uncomment for debugging:
// logSectionVisibility();

// ============== ADVANCED FEATURES ==============

/**
 * Copy code to clipboard functionality
 */
function setupCodeCopyButtons() {
    const codeBlocks = document.querySelectorAll('.code-block');

    codeBlocks.forEach(block => {
        const copyButton = document.createElement('button');
        copyButton.className = 'copy-btn';
        copyButton.textContent = 'Copy';
        copyButton.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            background: rgba(99, 102, 241, 0.8);
            color: white;
            border: none;
            padding: 0.4rem 0.8rem;
            border-radius: 6px;
            cursor: pointer;
            font-size: 0.85rem;
            opacity: 0;
            transition: all 0.2s ease;
        `;

        block.style.position = 'relative';
        block.appendChild(copyButton);

        // Show copy button on hover
        block.addEventListener('mouseenter', () => {
            copyButton.style.opacity = '1';
        });

        block.addEventListener('mouseleave', () => {
            copyButton.style.opacity = '0';
        });

        // Copy functionality
        copyButton.addEventListener('click', function() {
            const code = block.querySelector('code').textContent;
            navigator.clipboard.writeText(code).then(() => {
                const originalText = this.textContent;
                this.textContent = 'Copied!';
                setTimeout(() => {
                    this.textContent = originalText;
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy code: ', err);
            });
        });
    });
}

// Initialize copy buttons after a short delay
setTimeout(setupCodeCopyButtons, 500);

// ============== PAGE LOAD OPTIMIZATION ==============

/**
 * Lazy load images and optimize page load
 */
function optimizePageLoad() {
    // Preload fonts
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'font';
    link.href = 'https://fonts.googleapis.com/css2?family=Segoe+UI:wght@400;600;800&display=swap';
    document.head.appendChild(link);
}

optimizePageLoad();

// ============== ACCESSIBILITY FEATURES ==============

/**
 * Add focus visible styling
 */
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        document.body.classList.add('tab-focus');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('tab-focus');
});

/**
 * Announce dynamic content changes to screen readers
 */
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.style.position = 'absolute';
    announcement.style.left = '-10000px';
    announcement.textContent = message;
    document.body.appendChild(announcement);

    setTimeout(() => {
        announcement.remove();
    }, 1000);
}

// ============== INITIALIZATION ON PAGE LOAD ==============

/**
 * Track page analytics (optional)
 */
function trackPageView() {
    console.log('🎓 Mathematics Coding Assignment Presentation Loaded');
    console.log('Student: Rupam');
    console.log('Created with HTML, CSS, and JavaScript');
}

trackPageView();

// ============== EXPORT FUNCTIONS FOR EXTERNAL USE ==============

// Make functions available globally if needed
window.toggleSection = function(targetId) {
    const element = document.getElementById(targetId);
    if (element) {
        element.classList.toggle('active');
    }
};

window.copyCodeToClipboard = function(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        const code = element.textContent;
        navigator.clipboard.writeText(code).then(() => {
            announceToScreenReader('Code copied to clipboard');
        });
    }
};

// ============== END OF SCRIPT ==============

console.log('✨ All JavaScript features loaded successfully!');
