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
