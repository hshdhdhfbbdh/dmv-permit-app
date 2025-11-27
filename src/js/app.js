import { renderNavigation } from './components/Navigation.js';
import { renderHero } from './components/Hero.js';
import { renderFlashcards } from './components/Flashcard.js';
import { renderQuiz } from './components/Quiz.js';
import { renderHandbook } from './components/Handbook.js';
import { renderRoadSignGame } from './components/RoadSignGame.js';
import { renderExamSimulator } from './components/ExamSimulator.js';
import { renderWrittenTest } from './components/WrittenTest.js';
import { renderRoadmap } from './components/Roadmap.js';

// Simple Router
const routes = {
    '/': renderHero,
    '/flashcards': renderFlashcards,
    '/tests': renderQuiz,
    '/handbook': renderHandbook,
    '/game': renderRoadSignGame,
    '/simulator': renderExamSimulator,
    '/roadmap': renderRoadmap,
    '/written-test': renderWrittenTest,
};

function navigateTo(path) {
    window.history.pushState({}, path, window.location.origin + path);
    router();
}

function router() {
    const path = window.location.pathname;
    // Handle simple routing for now, default to Hero
    const view = routes[path] || routes['/'];

    const mainContent = document.getElementById('main-content');
    mainContent.innerHTML = ''; // Clear current content

    if (view) {
        view(mainContent);
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    renderNavigation(document.getElementById('main-header'));

    // Handle navigation links
    document.body.addEventListener('click', e => {
        const link = e.target.closest('[data-link]');
        if (link) {
            e.preventDefault();
            navigateTo(link.getAttribute('href'));
        }
    });

    // Handle back/forward browser buttons
    window.addEventListener('popstate', router);

    // Initial render
    router();
});
