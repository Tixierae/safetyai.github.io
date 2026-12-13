document.addEventListener('DOMContentLoaded', () => {

    // --- CONFIGURATION ---
    const html = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');
    const langToggle = document.getElementById('langToggle');
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');

    // --- THEME LOGIC ---
    // 1. Check storage on load
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    });

    function setTheme(theme) {
        html.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme); // Save to storage
        
        // Toggle Icons
        if (theme === 'dark') {
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        } else {
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        }
    }

    // --- LANGUAGE LOGIC ---
    // 1. Check storage on load. Default to 'en' if nothing saved.
    const savedLang = localStorage.getItem('lang') || 'en';
    setLanguage(savedLang);

    langToggle.addEventListener('click', () => {
        // Check current setting
        const currentLang = html.getAttribute('data-lang');
        const newLang = currentLang === 'en' ? 'fr' : 'en';
        setLanguage(newLang);
    });

    function setLanguage(lang) {
        // Set the attribute that CSS listens for
        html.setAttribute('data-lang', lang);
        html.lang = lang;
        const homeLabel = lang === 'fr' ? 'Accueil SafetyAI' : 'SafetyAI home';
        document.querySelectorAll('a.logo').forEach(link => link.setAttribute('aria-label', homeLabel));
        // Save to storage so it remembers on the next page
        localStorage.setItem('lang', lang); 
    }

    // Show a collapsed overview unless the link points to a specific answer.
    function showFaqTarget(hash) {
        if (!hash || hash === '#faq') {
            document.querySelectorAll('#faq details[open]').forEach(answer => {
                answer.open = false;
            });
            return;
        }
        const target = document.getElementById(hash.slice(1));
        if (target && target.matches('#faq details')) {
            target.open = true;
        }
    }

    if (document.getElementById('faq')) {
        showFaqTarget(window.location.hash);
        window.addEventListener('hashchange', () => showFaqTarget(window.location.hash));
        // Following the same link twice does not trigger a second hashchange.
        document.querySelectorAll('a[href="#faq"], a[href^="#faq-"]').forEach(link => {
            link.addEventListener('click', () => showFaqTarget(link.hash));
        });
    }

    // --- MOBILE MENU ---
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

});
