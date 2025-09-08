// Simple mobile menu toggle
const body = document.body;
const hamburger = document.getElementById('hamburger');
hamburger.addEventListener('click', () => {
    body.classList.toggle('menu-open');
});

// Close drawer when clicking a link (mobile)
document.getElementById('menuDrawer').addEventListener('click', (e) => {
    if (e.target.tagName === 'A') { body.classList.remove('menu-open'); }
});

// Optional: shrink nav on scroll
const nav = document.getElementById('nav');
let lastY = 0;
window.addEventListener('scroll', () => {
    const y = window.scrollY || 0;
    nav.style.backdropFilter = y > 8 ? 'saturate(180%) blur(14px)' : 'saturate(180%) blur(12px)';
    lastY = y;
});