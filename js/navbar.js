/**
 * navbar.js
 * Handles sticky navigation transitions and mobile menu toggle
 */

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    // Sticky Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const toggleMenu = (force) => {
        const isOpen = force !== undefined ? force : !navLinks.classList.contains('open');
        hamburger.classList.toggle('open', isOpen);
        navLinks.classList.toggle('open', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
        if (window.innerWidth <= 1023) {
            // Only hide the off-screen panel from assistive tech when we are
            // in the mobile layout and the menu is closed.
            navLinks.setAttribute('aria-hidden', String(!isOpen));
        } else {
            // On desktop the nav is always visible.
            navLinks.removeAttribute('aria-hidden');
        }
    };

    const isMobile = () => window.innerWidth <= 1023;
    // Keep the panel's hidden state in sync for assistive technology on load.
    if (isMobile()) {
        navLinks.setAttribute('aria-hidden', 'true');
    }

    hamburger.addEventListener('click', () => toggleMenu());

    // Close menu when link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('open')) {
                toggleMenu(false);
            }
        });
    });

    // Close menu with Escape key and restore focus to the hamburger
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('open')) {
            toggleMenu(false);
            hamburger.focus();
        }
    });

    // Reset menu state when resizing from mobile to desktop
    window.addEventListener('resize', () => {
        if (!isMobile() && navLinks.classList.contains('open')) {
            toggleMenu(false);
        } else if (isMobile()) {
            navLinks.setAttribute('aria-hidden', String(!navLinks.classList.contains('open')));
        }
    });

    // Copyright Year Update
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
