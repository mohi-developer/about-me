document.addEventListener('DOMContentLoaded', function() {
    console.log('Blog loaded');

    // Theme toggle functionality
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme preference or use system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.setAttribute('data-theme', savedTheme);
        body.className = savedTheme + '-theme';
        updateThemeIcon(savedTheme);
    } else {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            body.setAttribute('data-theme', 'dark');
            body.className = 'dark-theme';
            updateThemeIcon('dark');
        } else {
            body.setAttribute('data-theme', 'light');
            body.className = 'light-theme';
            updateThemeIcon('light');
        }
    }

    // Toggle theme on button click
    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        body.setAttribute('data-theme', newTheme);
        body.className = newTheme + '-theme';
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    // Update theme icon based on current theme
    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeToggle.textContent = '☀️';
            themeToggle.setAttribute('aria-label', 'تغییر حالت به روشن');
        } else {
            themeToggle.textContent = '🌙';
            themeToggle.setAttribute('aria-label', 'تغییر حالت به تیره');
        }
    }

    const footer = document.querySelector('footer');
    if (footer) {
        footer.style.cursor = 'pointer';
        footer.addEventListener('click', function() {
            alert('قدرت گرفته از HTML, CSS و JavaScript');
        });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const successMsg = document.getElementById('form-success');
            contactForm.reset();
            if (successMsg) {
                successMsg.hidden = false;
                setTimeout(function() {
                    successMsg.hidden = true;
                }, 5000);
            }
        });
    }
});