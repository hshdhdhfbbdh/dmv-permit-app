import { icons } from '../icons.js';
import { store } from '../store.js';

export function renderQuiz(container) {
    let currentQuestionIndex = 0;
    let score = 0;
    let showResults = false;
    // Randomize questions
    const questions = [...store.quizQuestions].sort(() => Math.random() - 0.5);

    function render() {
        if (showResults) {
            container.innerHTML = `
                <section class="quiz-section animate-fade-in" style="padding: 2rem 0; max-width: 600px; margin: 0 auto; text-align: center;">
                    <div class="card">
                        <h2 style="font-size: 2rem; margin-bottom: 1rem;">Quiz Complete!</h2>
                        <div style="color: var(--accent-color); margin-bottom: 1rem;">${icons.trophy}</div>
                        <p style="font-size: 1.25rem; margin-bottom: 2rem;">You scored <strong>${score}</strong> out of <strong>${questions.length}</strong></p>
                        <button id="restart-btn" class="btn btn-primary">Try Again</button>
                    </div>
                </section>
            `;
            container.querySelector('#restart-btn').addEventListener('click', () => {
                // Call renderQuiz again to get fresh randomization
                renderQuiz(container);
            });
            return;
        }

        const question = questions[currentQuestionIndex];
        const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

        container.innerHTML = `
            <section class="quiz-section animate-fade-in" style="padding: 2rem 0; max-width: 800px; margin: 0 auto;">
                <div class="container">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                        <h2 style="font-size: 1.5rem;">Practice Test</h2>
                        <span style="color: var(--text-secondary);">Question ${currentQuestionIndex + 1} of ${questions.length}</span>
                    </div>

                    <div class="progress-bar" style="width: 100%; height: 6px; background: var(--border-color); border-radius: var(--radius-full); margin-bottom: 2rem; overflow: hidden;">
                        <div style="width: ${progress}%; height: 100%; background: var(--success-color); transition: width 0.3s ease;"></div>
                    </div>

                    <div class="card animate-slide-up">
                        <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1.5rem;">${question.question}</h3>
                        
                        <div class="options" style="display: flex; flex-direction: column; gap: 1rem;">
                            ${question.options.map((option, index) => `
                                <button class="option-btn" data-index="${index}" style="
                                    text-align: left;
                                    padding: 1rem;
                                    border: 1px solid var(--border-color);
                                    border-radius: var(--radius-md);
                                    background: white;
                                    transition: all 0.2s;
                                    font-size: 1rem;
                                ">${option}</button>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </section>
        `;

        const options = container.querySelectorAll('.option-btn');
        options.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const selectedIndex = parseInt(e.target.dataset.index);
                const isCorrect = selectedIndex === question.correctIndex;

                if (isCorrect) {
                    score++;
                    e.target.style.background = 'var(--success-color)';
                    e.target.style.color = 'white';
                    e.target.style.borderColor = 'var(--success-color)';
                } else {
                    e.target.style.background = 'var(--error-color)';
                    e.target.style.color = 'white';
                    e.target.style.borderColor = 'var(--error-color)';
                    // Highlight correct answer
                    options[question.correctIndex].style.background = 'var(--success-color)';
                    options[question.correctIndex].style.color = 'white';
                }

                // Disable all buttons
                options.forEach(b => b.disabled = true);

                // Wait and go to next
                setTimeout(() => {
                    if (currentQuestionIndex < questions.length - 1) {
                        currentQuestionIndex++;
                    } else {
                        showResults = true;
                    }
                    render();
                }, 1500);
            });
        });
    }

    render();
}
