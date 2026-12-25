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
document.getElementById('link-email').addEventListener('click', () => {
    const display = document.getElementById('email-display');
    const oldDisplayText = display.textContent;
    const oldDisplayColor = display.style.color;

    // remove "mailto:" before writing to clipboard
    const email = document.getElementById('link-email').href.replace("mailto:", "");
    navigator.clipboard.writeText(email).then(() => {
        // Visual feedback
        display.style.color = 'var(--text-primary)';
        display.textContent = 'Copied!';

        // Reset after 2 seconds
        setTimeout(() => {
            display.style.color = oldDisplayColor;
            display.textContent = oldDisplayText;
        }, 2000);
    });
});
