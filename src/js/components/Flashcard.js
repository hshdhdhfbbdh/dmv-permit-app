import { store } from '../store.js';

export function renderFlashcards(container) {
    let currentIndex = 0;
    let isFlipped = false;
    // Randomize cards on load
    const cards = [...store.flashcards].sort(() => Math.random() - 0.5);

    // Initial Render - Static Structure
    container.innerHTML = `
        <section class="flashcards-section animate-fade-in" style="padding: 2rem 0; max-width: 800px; margin: 0 auto;">
            <div class="container" style="text-align: center;">
                <h2 class="animate-slide-up" style="font-size: 2rem; margin-bottom: 2rem;">Flashcards</h2>
                
                <div class="progress-bar" style="width: 100%; height: 6px; background: var(--border-color); border-radius: var(--radius-full); margin-bottom: 2rem; overflow: hidden;">
                    <div id="progress-fill" style="width: 0%; height: 100%; background: var(--primary-color); transition: width 0.3s ease;"></div>
                </div>

                <div class="card-container" style="perspective: 1000px; margin-bottom: 2rem; cursor: pointer;">
                    <div id="flashcard" class="flashcard" style="
                        position: relative;
                        width: 100%;
                        min-height: 400px;
                        transform-style: preserve-3d;
                        transition: transform 0.6s cubic-bezier(0.4, 0.0, 0.2, 1);
                    ">
                        <!-- Front -->
                        <div class="card-face card-front" style="
                            position: absolute;
                            width: 100%;
                            height: 100%;
                            backface-visibility: hidden;
                            background: white;
                            border-radius: var(--radius-lg);
                            box-shadow: var(--shadow-lg);
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            justify-content: center;
                            padding: 2rem;
                            border: 1px solid var(--border-color);
                        ">
                            <span id="card-category" style="font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.05em; color: #000000 !important; margin-bottom: 1rem; font-weight: 600;"></span>
                            <h3 id="card-question" style="font-size: 1.5rem; font-weight: 700; color: #000000 !important;"></h3>
                            <p style="margin-top: 2rem; color: #000000 !important; font-size: 0.875rem; font-weight: 500;">Click to flip</p>
                        </div>

                        <!-- Back -->
                        <div class="card-face card-back" style="
                            position: absolute;
                            width: 100%;
                            height: 100%;
                            backface-visibility: hidden;
                            background: var(--primary-color);
                            color: white;
                            border-radius: var(--radius-lg);
                            box-shadow: var(--shadow-lg);
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            justify-content: center;
                            padding: 2rem;
                            transform: rotateY(180deg);
                        ">
                            <h3 id="card-answer" style="font-size: 1.25rem; line-height: 1.6; font-weight: 500;"></h3>
                        </div>
                    </div>
                </div>

                <div class="controls" style="display: flex; justify-content: center; gap: 1rem;">
                    <button id="prev-btn" class="btn" style="background: var(--surface-color); border: var(--surface-border); color: var(--text-primary);">Previous</button>
                    <button id="next-btn" class="btn btn-primary">Next Card</button>
                </div>
                
                <p id="card-counter" style="margin-top: 1rem; color: var(--text-secondary);"></p>
            </div>
        </section>
    `;

    // Elements
    const cardEl = container.querySelector('#flashcard');
    const progressFill = container.querySelector('#progress-fill');
    const categoryEl = container.querySelector('#card-category');
    const questionEl = container.querySelector('#card-question');
    const answerEl = container.querySelector('#card-answer');
    const counterEl = container.querySelector('#card-counter');
    const prevBtn = container.querySelector('#prev-btn');
    const nextBtn = container.querySelector('#next-btn');

    function updateCard() {
        const card = cards[currentIndex];

        // Update Content
        categoryEl.textContent = card.category;
        questionEl.textContent = card.question;
        answerEl.textContent = card.answer;
        counterEl.textContent = `Card ${currentIndex + 1} of ${cards.length}`;

        // Update Progress
        const progress = ((currentIndex + 1) / cards.length) * 100;
        progressFill.style.width = `${progress}%`;

        // Update Buttons
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === cards.length - 1;
    }

    // Event Listeners
    container.querySelector('.card-container').addEventListener('click', () => {
        isFlipped = !isFlipped;
        cardEl.style.transform = isFlipped ? 'rotateY(180deg)' : 'rotateY(0)';
    });

    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (currentIndex > 0) {
            // Reset flip first
            if (isFlipped) {
                isFlipped = false;
                cardEl.style.transform = 'rotateY(0)';

                // Wait for half of transition (300ms) to update content so it's hidden during flip
                setTimeout(() => {
                    currentIndex--;
                    updateCard();
                }, 300);
            } else {
                // If not flipped, just change content immediately (or with small fade if we wanted)
                currentIndex--;
                updateCard();
            }
        }
    });

    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (currentIndex < cards.length - 1) {
            // Reset flip first
            if (isFlipped) {
                isFlipped = false;
                cardEl.style.transform = 'rotateY(0)';

                // Wait for half of transition (300ms) to update content so it's hidden during flip
                setTimeout(() => {
                    currentIndex++;
                    updateCard();
                }, 300);
            } else {
                currentIndex++;
                updateCard();
            }
        }
    });

    // Initial Update
    updateCard();
}
