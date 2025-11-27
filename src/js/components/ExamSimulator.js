import { icons } from '../icons.js';
import { store } from '../store.js';

export function renderExamSimulator(container) {
    let currentQuestionIndex = 0;
    let score = 0;
    let timeLeft = 20 * 60; // 20 minutes
    let isExamActive = false;
    let timerInterval;
    let userAnswers = []; // Store answers to review later

    // In a real app, we'd pick a random subset of questions
    // For now, use all available questions
    const questions = store.quizQuestions;
    const PASSING_SCORE = Math.ceil(questions.length * 0.8); // 80% to pass

    function startExam() {
        currentQuestionIndex = 0;
        score = 0;
        timeLeft = 20 * 60;
        isExamActive = true;
        userAnswers = new Array(questions.length).fill(null);

        startTimer();
        render();
    }

    function startTimer() {
        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            timeLeft--;
            if (timeLeft <= 0) {
                submitExam();
            } else {
                updateTimerDisplay();
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        const timerEl = container.querySelector('#exam-timer');
        if (timerEl) {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            timerEl.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
    }

    function submitExam() {
        isExamActive = false;
        clearInterval(timerInterval);
        renderResults();
    }

    function renderResults() {
        const passed = score >= PASSING_SCORE;
        container.innerHTML = `
            <section class="exam-section animate-fade-in" style="padding: 2rem 0; text-align: center;">
                <div class="card" style="max-width: 600px; margin: 0 auto;">
                    <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">Exam Results</h2>
                    <div style="color: ${passed ? 'var(--success-color)' : 'var(--text-secondary)'}; margin-bottom: 1rem;">${passed ? icons.trophy : icons.book}</div>
                    <h3 style="font-size: 2rem; color: ${passed ? 'var(--success-color)' : 'var(--error-color)'}; margin-bottom: 1rem;">
                        ${passed ? 'PASSED' : 'FAILED'}
                    </h3>
                    <p style="font-size: 1.25rem; margin-bottom: 2rem;">
                        You scored <strong>${score}</strong> out of <strong>${questions.length}</strong>
                        <br>
                        <span style="font-size: 0.875rem; color: var(--text-secondary);">Passing score: ${PASSING_SCORE}</span>
                    </p>
                    <button id="retry-btn" class="btn btn-primary">Take Again</button>
                </div>
            </section>
        `;
        container.querySelector('#retry-btn').addEventListener('click', startExam);
    }

    function handleAnswer(questionIndex, optionIndex) {
        if (userAnswers[questionIndex] !== null) return; // Already answered

        userAnswers[questionIndex] = optionIndex;
        if (optionIndex === questions[questionIndex].correctIndex) {
            score++;
        }

        // Auto advance after short delay
        setTimeout(() => {
            if (currentQuestionIndex < questions.length - 1) {
                currentQuestionIndex++;
                render();
            } else {
                submitExam();
            }
        }, 500);
    }

    function render() {
        if (!isExamActive) {
            // Start Screen
            container.innerHTML = `
                <section class="exam-section animate-fade-in" style="padding: 2rem 0; text-align: center;">
                    <div class="card" style="max-width: 600px; margin: 0 auto;">
                        <h2 style="font-size: 2rem; margin-bottom: 1rem;">Exam Simulator</h2>
                        <p style="color: var(--text-secondary); margin-bottom: 2rem;">
                            Simulate the real California DMV Permit Test.
                            <br>
                            <strong>${questions.length} Questions</strong> • <strong>20 Minutes</strong> • <strong>80% to Pass</strong>
                        </p>
                        <div style="display: flex; justify-content: center; gap: 1rem; margin-bottom: 2rem; color: var(--primary-color);">
                            ${icons.card} ${icons.clock}
                        </div>
                        <button id="start-exam-btn" class="btn btn-primary" style="font-size: 1.25rem; padding: 1rem 3rem;">Start Exam</button>
                    </div>
                </section>
            `;
            container.querySelector('#start-exam-btn').addEventListener('click', startExam);
            return;
        }

        // Exam Interface
        const question = questions[currentQuestionIndex];
        const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

        container.innerHTML = `
            <section class="exam-section animate-fade-in" style="padding: 2rem 0; max-width: 800px; margin: 0 auto;">
                <div class="container">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                        <h2 style="font-size: 1.5rem;">Question ${currentQuestionIndex + 1}/${questions.length}</h2>
                        <div class="timer" style="font-size: 1.25rem; font-weight: 600; color: var(--text-primary);">
                            Time Left: <span id="exam-timer">20:00</span>
                        </div>
                    </div>

                    <div class="progress-bar" style="width: 100%; height: 6px; background: var(--border-color); border-radius: var(--radius-full); margin-bottom: 2rem; overflow: hidden;">
                        <div style="width: ${progress}%; height: 100%; background: var(--primary-color); transition: width 0.3s ease;"></div>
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
                                    cursor: pointer;
                                ">${option}</button>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </section>
        `;

        updateTimerDisplay();

        container.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Visual feedback for selection
                e.target.style.background = 'var(--primary-color)';
                e.target.style.color = 'white';
                handleAnswer(currentQuestionIndex, parseInt(e.target.dataset.index));
            });
        });
    }

    render();
}
