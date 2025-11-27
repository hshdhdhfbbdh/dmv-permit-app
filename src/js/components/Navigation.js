import { icons } from '../icons.js';

export function renderNavigation(container) {
    container.innerHTML = `
        <nav class="container" style="display: flex; justify-content: space-between; align-items: center; height: 80px;">
            <div style="display: flex; align-items: center; gap: 1rem;">
                <button id="back-btn" class="btn" style="padding: 0.5rem; background: transparent; color: var(--text-primary); box-shadow: none; display: flex; align-items: center; gap: 0.5rem;">
                    <span style="font-size: 1.2rem;">←</span> Back
                </button>
                <a href="/" data-link class="logo" style="font-weight: 700; font-size: 1.5rem; color: var(--primary-color); display: flex; align-items: center; gap: 0.5rem;">
                    <span style="color: var(--accent-color);">${icons.car}</span> CA DMV Prep
                </a>
            </div>
            <div class="nav-links" style="display: flex; gap: 2rem; align-items: center;">
                <a href="/" data-link style="font-weight: 500; color: var(--text-primary); transition: color 0.2s;">Home</a>
                <a href="/flashcards" data-link style="font-weight: 500; color: var(--text-secondary); transition: color 0.2s;">Flashcards</a>
                <a href="/tests" data-link style="font-weight: 500; color: var(--text-secondary); transition: color 0.2s;">Practice Tests</a>
                <a href="/game" data-link style="font-weight: 500; color: var(--text-secondary); transition: color 0.2s;">Road Signs</a>
                <a href="/handbook" data-link style="font-weight: 500; color: var(--text-secondary); transition: color 0.2s;">Handbook</a>
                <button id="theme-toggle" class="btn" style="padding: 0.5rem; background: transparent; color: var(--text-primary); box-shadow: none;">
                    ${document.documentElement.getAttribute('data-theme') === 'light' ? icons.moon : icons.sun}
                </button>
            </div>
            <a href="/tests" data-link class="btn btn-primary">Start Quiz</a>
        </nav>
    `;

    // Back Button Logic
    container.querySelector('#back-btn').addEventListener('click', () => {
        window.history.back();
    });

    // Add hover effects via JS or keep in CSS
    const links = container.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => link.style.color = 'var(--primary-color)');
        link.addEventListener('mouseleave', () => link.style.color = 'var(--text-secondary)');
    });

    // Theme Toggle Logic
    const toggleBtn = container.querySelector('#theme-toggle');
    toggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        toggleBtn.innerHTML = newTheme === 'light' ? icons.moon : icons.sun;
    });
}
