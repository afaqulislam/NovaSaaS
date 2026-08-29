/**
 * scrollAnimations.js
 * Uses IntersectionObserver to trigger animations when elements enter the viewport
 */

document.addEventListener('DOMContentLoaded', () => {
    // Gate scroll-reveal animations behind JS so content is always visible
    // if scripting is disabled or fails to load.
    document.documentElement.classList.add('js-enabled');

    const animationOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once animation has triggered
                observer.unobserve(entry.target);
            }
        });
    }, animationOptions);

    const animatedElements = document.querySelectorAll('[data-animate]');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});
