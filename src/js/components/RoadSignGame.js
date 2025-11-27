import { icons } from '../icons.js';
import { store } from '../store.js';

export function renderRoadSignGame(container) {
    let score = 0;
    let timeLeft = 30;
    let isPlaying = false;
    let currentSign = null;
    let timerInterval;

    const signs = store.roadSigns;

    function startGame() {
        score = 0;
        timeLeft = 30;
        isPlaying = true;
        nextRound();
        startTimer();
    }

    function startTimer() {
        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            timeLeft--;
            if (timeLeft <= 0) {
                endGame();
            } else {
                updateTimerDisplay();
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        const timerEl = container.querySelector('#timer');
        if (timerEl) timerEl.textContent = timeLeft;
    }

    function endGame() {
        isPlaying = false;
        clearInterval(timerInterval);
        render();
    }

    function nextRound() {
        if (!isPlaying) return;
        currentSign = signs[Math.floor(Math.random() * signs.length)];
        render();
    }

    function handleGuess(guessName) {
        if (!isPlaying) return;

        if (guessName === currentSign.name) {
            score += 10;
            // Visual feedback could go here
            nextRound();
        } else {
            score = Math.max(0, score - 5);
            // Shake animation or error feedback
            const gameArea = container.querySelector('.game-area');
            gameArea.classList.add('shake');
            setTimeout(() => gameArea.classList.remove('shake'), 500);
        }
    }

    function render() {
        if (!isPlaying && timeLeft === 0) {
            // Game Over Screen
            container.innerHTML = `
                <section class="game-section animate-fade-in" style="padding: 2rem 0; text-align: center;">
                    <div class="card" style="max-width: 500px; margin: 0 auto;">
                        <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">Time's Up!</h2>
                        <div style="color: var(--accent-color); margin-bottom: 1rem;">${icons.trophy}</div>
                        <p style="font-size: 1.5rem; margin-bottom: 2rem;">Final Score: <strong>${score}</strong></p>
                        <button id="start-btn" class="btn btn-primary">Play Again</button>
                    </div>
                </section>
            `;
            container.querySelector('#start-btn').addEventListener('click', startGame);
            return;
        }

        if (!isPlaying) {
            // Start Screen
            container.innerHTML = `
                <section class="game-section animate-fade-in" style="padding: 2rem 0; text-align: center;">
                    <div class="card" style="max-width: 600px; margin: 0 auto;">
                        <h2 style="font-size: 2rem; margin-bottom: 1rem;">Road Sign Blitz</h2>
                        <p style="color: var(--text-secondary); margin-bottom: 2rem;">Identify as many road signs as you can in 30 seconds!</p>
                        <div style="display: flex; justify-content: center; gap: 1rem; margin-bottom: 2rem; color: var(--primary-color);">
                            ${icons.stop} ${icons.alert}
                        </div>
                        <button id="start-btn" class="btn btn-primary" style="font-size: 1.25rem; padding: 1rem 3rem;">Start Game</button>
                    </div>
                </section>
            `;
            container.querySelector('#start-btn').addEventListener('click', startGame);
            return;
        }

        // Gameplay Screen
        // Generate 3 random options including the correct one
        const options = [currentSign];
        while (options.length < 4) {
            const randomSign = signs[Math.floor(Math.random() * signs.length)];
            if (!options.find(s => s.id === randomSign.id)) {
                options.push(randomSign);
            }
        }
        // Shuffle options
        options.sort(() => Math.random() - 0.5);

        container.innerHTML = `
            <section class="game-section animate-fade-in" style="padding: 2rem 0; max-width: 800px; margin: 0 auto;">
                <div class="container">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                        <div class="score" style="font-size: 1.5rem; font-weight: 700; color: var(--primary-color);">Score: ${score}</div>
                        <div class="timer" style="font-size: 1.5rem; font-weight: 700; color: ${timeLeft < 10 ? 'var(--error-color)' : 'var(--text-primary)'}; display: flex; align-items: center; gap: 0.5rem;">
                            ${icons.clock} <span id="timer">${timeLeft}</span>s
                        </div>
                    </div>

                    <div class="game-area card" style="text-align: center; padding: 3rem;">
                        <div class="sign-display" style="font-size: 8rem; margin-bottom: 3rem; animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
                            ${currentSign.icon}
                        </div>
                        
                        <div class="options-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
                            ${options.map(opt => `
                                <button class="option-btn btn" data-name="${opt.name}" style="
                                    background: white; 
                                    border: 2px solid var(--border-color); 
                                    padding: 1.5rem; 
                                    font-size: 1.125rem;
                                    height: 100%;
                                ">${opt.name}</button>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </section>
        `;

        // Add shake animation style if not present
        if (!document.getElementById('shake-style')) {
            const style = document.createElement('style');
            style.id = 'shake-style';
            style.textContent = `
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-10px); }
                    75% { transform: translateX(10px); }
                }
                .shake { animation: shake 0.4s ease-in-out; }
                @keyframes popIn {
                    from { transform: scale(0.5); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }

        container.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', (e) => handleGuess(e.target.dataset.name));
        });
    }

    render();
}
