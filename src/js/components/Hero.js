import { icons } from '../icons.js';

export function renderHero(container) {
    container.innerHTML = `
        <section class="hero animate-fade-in" style="text-align: center; padding: 6rem 0;">
            <div class="container">
                <h1 class="animate-slide-up stagger-1 text-gradient" style="font-size: 4rem; font-weight: 800; letter-spacing: -0.02em; margin-bottom: 1.5rem;">
                    Ace Your California<br>DMV Permit Test
                </h1>
                <p class="animate-slide-up stagger-2" style="font-size: 1.25rem; color: var(--text-secondary); max-width: 600px; margin: 0 auto 3rem;">
                    Master the 2025 Handbook with our professional practice tests, interactive flashcards, and smart study guides.
                </p>
                
                <div class="animate-slide-up stagger-3" style="display: flex; justify-content: center; gap: 1rem; margin-bottom: 4rem;">
                    <a href="/tests" data-link class="btn btn-primary" style="font-size: 1.125rem; padding: 1rem 2.5rem;">
                        Start Practice Test
                    </a>
                    <a href="/flashcards" data-link class="btn" style="background: var(--surface-color); border: var(--surface-border); color: var(--text-primary); font-size: 1.125rem; padding: 1rem 2.5rem;">
                        View Flashcards
                    </a>
                </div>

                <div class="features-grid animate-slide-up stagger-3" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; text-align: left;">
                    <a href="/simulator" data-link class="card" style="text-decoration: none; color: inherit; display: block;">
                        <div style="color: var(--primary-color); margin-bottom: 1rem;">${icons.card}</div>
                        <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem;">Exam Simulator</h3>
                        <p style="color: var(--text-secondary);">Timed, full-length practice exams to test your readiness.</p>
                    </a>
                    <a href="/roadmap" data-link class="card" style="text-decoration: none; color: inherit; display: block;">
                        <div style="color: var(--accent-color); margin-bottom: 1rem;">${icons.map}</div>
                        <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem;">Licensing Roadmap</h3>
                        <p style="color: var(--text-secondary);">Track your progress from permit to license.</p>
                    </a>
                    <a href="/written-test" data-link class="card" style="text-decoration: none; color: inherit; display: block;">
                        <div style="color: var(--primary-color); margin-bottom: 1rem;">${icons.book}</div>
                        <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem;">Written Test</h3>
                        <p style="color: var(--text-secondary);">Practice with AI-graded written questions.</p>
                    </a>
                </div>
            </div>
        </section>
    `;
}
