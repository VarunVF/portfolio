// Section links: show an arrow when there are more links to that side
const linkRow = document.querySelector('.section-links > div');
const leftArrow = document.querySelector('.scroll-left');
const rightArrow = document.querySelector('.scroll-right');

function updateArrows() {
    const maxScroll = linkRow.scrollWidth - linkRow.clientWidth;
    leftArrow.hidden = linkRow.scrollLeft <= 1;
    rightArrow.hidden = linkRow.scrollLeft >= maxScroll - 1;
}

leftArrow.addEventListener('click', () => linkRow.scrollBy({ left: -200, behavior: 'smooth' }));
rightArrow.addEventListener('click', () => linkRow.scrollBy({ left: 200, behavior: 'smooth' }));
linkRow.addEventListener('scroll', updateArrows);
new ResizeObserver(updateArrows).observe(linkRow);
document.fonts.ready.then(updateArrows);


// Email address copying
const emailLink = document.getElementById('link-email');
const emailDisplay = document.getElementById('email-display');
const emailText = emailDisplay.textContent;
let emailResetTimer;

emailLink.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(emailText);
    } catch {
        return; // no clipboard access: the mailto link still opens
    }

    // Visual feedback, reset after 2 seconds
    emailDisplay.style.color = 'var(--text-primary)';
    emailDisplay.textContent = 'Copied!';
    clearTimeout(emailResetTimer);
    emailResetTimer = setTimeout(() => {
        emailDisplay.style.color = '';
        emailDisplay.textContent = emailText;
    }, 2000);
});


// glgame2d clip: play on its own only when the visitor hasn't asked for reduced motion.
// Otherwise show the poster with controls so they can play it themselves.
const clip = document.getElementById('glgame2d-clip');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function applyMotionPreference() {
    if (reduceMotion.matches) {
        clip.pause();
        clip.controls = true;
    } else {
        clip.controls = false;
        clip.play().catch(() => {});
    }
}

applyMotionPreference();
reduceMotion.addEventListener('change', applyMotionPreference);
