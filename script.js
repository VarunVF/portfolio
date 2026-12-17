// Mobile menu
const mobileMenu = document.getElementById('mobile-menu');

document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Collapse the menu again once a link is picked
mobileMenu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});


// Email address copying
document.getElementById('link-email').addEventListener('click', () => {
    const display = document.getElementById('email-display');
    const oldDisplayText = display.textContent;
    const oldDisplayColor = display.style.color;

    // remove "mailto:" before writing to clipboard
    const email = document.getElementById('link-email').href.replace("mailto:", "");
    navigator.clipboard.writeText(email).then(() => {
        // Visual feedback
        display.style.color = '#00e5a0';
        display.textContent = 'Copied!';

        // Reset after 2 seconds
        setTimeout(() => {
            display.style.color = oldDisplayColor;
            display.textContent = oldDisplayText;
        }, 2000);
    });
});
