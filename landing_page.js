/**
 * DORSU Esports Streaming Website - Interactive Features
 * This file contains all JavaScript functionality for making the site interactive
 */

// ============================================
// 1. ENHANCED BUTTON INTERACTIONS
// ============================================

/**
 * Add click effects to all buttons
 * Creates a ripple effect and shrink animation on click
 */
function initButtonClickEffects() {
    const buttons = document.querySelectorAll('.button');

    buttons.forEach(button => {
        button.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// ============================================
// 2. MOBILE NAVIGATION
// ============================================
function initMobileNavigation() {
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link, .nav-cta');

    if (!toggle || !menu) return;

    const closeMenu = () => {
        menu.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
    };

    const openMenu = () => {
        menu.classList.add('open');
        toggle.classList.add('open');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Close menu');
    };

    toggle.addEventListener('click', () => {
        const isOpen = menu.classList.contains('open');
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    document.addEventListener('click', (e) => {
        if (!menu.classList.contains('open')) return;
        if (toggle.contains(e.target) || menu.contains(e.target)) return;
        closeMenu();
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) {
            closeMenu();
        }
    });
}

// ============================================
// 3. SCROLL ANIMATIONS (IntersectionObserver)
// ============================================

/**
 * Animate elements when they come into view
 * Uses IntersectionObserver for better performance
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.scroll-animate');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// 4. STICKY NAVIGATION WITH SHADOW
// ============================================

function initStickyNavigation() {
    const nav = document.querySelector('.navbar');
    if (!nav) return;

    const onScroll = () => {
        if (window.pageYOffset > 30) {
            nav.classList.add('navbar-scrolled');
        } else {
            nav.classList.remove('navbar-scrolled');
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

// ============================================
// 5. NAVIGATION LINK HIGHLIGHTING ON SCROLL
// ============================================

function initNavigationHighlighting() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    const sections = document.querySelectorAll('section[id]');

    if (navLinks.length === 0 || sections.length === 0) return;

    const updateActive = () => {
        let current = '';
        const offset = 140;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - offset;
            const sectionBottom = sectionTop + section.offsetHeight;
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionBottom) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
}

// ============================================
// 6. BACK TO TOP BUTTON
// ============================================

function initBackToTopButton() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.classList.add('back-to-top');
    backToTopBtn.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    backToTopBtn.setAttribute('type', 'button');
    document.body.appendChild(backToTopBtn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// 7. SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();
            const nav = document.querySelector('.navbar');
            const navHeight = nav ? nav.offsetHeight : 0;
            const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 10;

            window.scrollTo({
                top: Math.max(top, 0),
                behavior: 'smooth'
            });
        });
    });
}

// ============================================
// 8. ADD SCROLL ANIMATION CLASSES TO ELEMENTS
// ============================================

function addScrollAnimationClasses() {
    // Only add to section-level elements that don't already have it and aren't in the hero.
    const selectors = [
        '.content-section .section-content > h2:not(.scroll-animate)',
        '.content-section .section-content > p:not(.scroll-animate)',
        '.developers .card:not(.scroll-animate)'
    ];

    document.querySelectorAll(selectors.join(', ')).forEach(el => {
        // Avoid hiding hero elements
        if (el.closest('.hero-section')) return;
        el.classList.add('scroll-animate');
    });
}

// ============================================
// INITIALIZE ALL FEATURES
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initButtonClickEffects();
    initMobileNavigation();
    addScrollAnimationClasses();
    initScrollAnimations();
    initStickyNavigation();
    initNavigationHighlighting();
    initBackToTopButton();
    initSmoothScroll();
});
