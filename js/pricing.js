/**
 * pricing.js
 * Handles the monthly/annually pricing toggle logic
 */

document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('pricing-toggle');
    const priceElements = document.querySelectorAll('.price-amount');
    const billedLabel = document.querySelector('.featured .billed-annually-label');

    if (!toggle || priceElements.length === 0) return;

    toggle.addEventListener('change', () => {
        const isAnnual = toggle.checked;

        priceElements.forEach(el => {
            const monthlyPrice = el.getAttribute('data-monthly');
            const annualPrice = el.getAttribute('data-annual');
            
            if (!monthlyPrice || monthlyPrice === 'Custom') return;

            // Transition effect
            el.style.opacity = '0';
            el.style.transform = 'translateY(5px)';
            el.style.transition = 'all 0.2s ease';
            
            setTimeout(() => {
                if (isAnnual) {
                    el.textContent = annualPrice;
                } else {
                    el.textContent = monthlyPrice;
                }
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, 200);
        });

        // Update featured label
        if (billedLabel) {
            billedLabel.textContent = isAnnual ? 'Billed annually' : 'Billed monthly';
        }
    });
});
