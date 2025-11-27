import { store } from '../store.js';

export function renderWrittenTest(container) {
    // Get a random question from the store
    const randomQuestion = store.flashcards[Math.floor(Math.random() * store.flashcards.length)];

    // Check for saved API key
    const savedKey = localStorage.getItem('gemini_api_key') || '';

    container.innerHTML = `
        <section class="written-test-section animate-fade-in" style="padding: 2rem 0; max-width: 800px; margin: 0 auto;">
            <div class="container">
                <h2 class="animate-slide-up" style="font-size: 2rem; margin-bottom: 2rem; text-align: center;">Written Test Practice</h2>
                
                <div class="card animate-slide-up stagger-1" style="margin-bottom: 2rem;">
                    <div style="margin-bottom: 1.5rem;">
                        <details style="margin-bottom: 1rem; border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 0.5rem;">
                            <summary style="cursor: pointer; font-weight: 500; color: var(--primary-color);">How to get a Gemini API Key</summary>
                            <div style="padding-top: 1rem; font-size: 0.875rem; color: var(--text-secondary); line-height: 1.6;">
                                <ol style="padding-left: 1.5rem; margin: 0;">
                                    <li>Go to <a href="https://aistudio.google.com/app/apikey" target="_blank" style="color: var(--accent-color);">Google AI Studio</a>.</li>
                                    <li>Click on <strong>"Create API key"</strong>.</li>
                                    <li>Select a project (or create a new one).</li>
                                    <li>Copy the generated key and paste it below.</li>
                                </ol>
                                <p style="margin-top: 0.5rem; font-size: 0.75rem;">Note: The free tier is sufficient for this app.</p>
                            </div>
                        </details>

                        <label for="api-key-input" style="display: block; margin-bottom: 0.5rem; color: var(--text-secondary); font-size: 0.875rem;">Gemini API Key (Required)</label>
                        <input type="password" id="api-key-input" value="${savedKey}" placeholder="Enter your Gemini API Key" style="
                            width: 100%;
                            padding: 0.75rem;
                            border-radius: var(--radius-md);
                            border: 1px solid var(--border-color);
                            background: rgba(0, 0, 0, 0.2);
                            color: var(--text-primary);
                            font-family: inherit;
                        ">
                        <p style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.5rem;">Your key is stored locally in your browser.</p>
                    </div>

                    <span style="font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-secondary); margin-bottom: 1rem; display: block;">Question</span>
                    <h3 style="font-size: 1.5rem; font-weight: 600; margin-bottom: 2rem;">${randomQuestion.question}</h3>
                    
                    <div class="input-group" style="margin-bottom: 2rem;">
                        <label for="answer-input" style="display: block; margin-bottom: 0.5rem; color: var(--text-secondary);">Your Answer:</label>
                        <textarea id="answer-input" rows="6" style="
                            width: 100%;
                            padding: 1rem;
                            border-radius: var(--radius-md);
                            border: 1px solid var(--border-color);
                            background: rgba(0, 0, 0, 0.2);
                            color: var(--text-primary);
                            font-family: inherit;
                            font-size: 1rem;
                            resize: vertical;
                        " placeholder="Type your answer here..."></textarea>
                    </div>

                    <button id="submit-btn" class="btn btn-primary" style="width: 100%;">Submit Answer</button>
                    <p id="error-msg" style="color: var(--error-color); margin-top: 1rem; display: none; text-align: center;"></p>
                </div>

                <div id="result-container" class="card animate-slide-up stagger-2" style="display: none; border-color: var(--primary-color);">
                    <div style="text-align: center; margin-bottom: 1.5rem;">
                        <div id="score-badge" style="
                            display: inline-block;
                            padding: 0.5rem 1.5rem;
                            background: var(--primary-color);
                            color: white;
                            border-radius: var(--radius-full);
                            font-weight: 700;
                            font-size: 1.25rem;
                            margin-bottom: 1rem;
                        ">Score: <span id="score-value">--</span>%</div>
                        <h4 style="font-size: 1.25rem; margin-bottom: 0.5rem;">AI Feedback</h4>
                    </div>
                    <div id="feedback-text" style="color: var(--text-secondary); line-height: 1.6; margin-bottom: 1.5rem;"></div>
                    
                    <div style="background: rgba(255, 255, 255, 0.05); padding: 1rem; border-radius: var(--radius-md);">
                        <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 0.5rem;">Correct Answer:</p>
                        <p style="font-weight: 500;">${randomQuestion.answer}</p>
                    </div>

                    <button id="try-again-btn" class="btn" style="margin-top: 2rem; width: 100%; background: var(--surface-color); border: var(--surface-border); color: var(--text-primary);">Try Another Question</button>
                </div>
            </div>
        </section>
    `;

    const submitBtn = container.querySelector('#submit-btn');
    const input = container.querySelector('#answer-input');
    const apiKeyInput = container.querySelector('#api-key-input');
    const resultContainer = container.querySelector('#result-container');
    const scoreValue = container.querySelector('#score-value');
    const feedbackText = container.querySelector('#feedback-text');
    const tryAgainBtn = container.querySelector('#try-again-btn');
    const errorMsg = container.querySelector('#error-msg');

    submitBtn.addEventListener('click', async () => {
        const userAnswer = input.value.trim();
        const apiKey = apiKeyInput.value.trim();

        errorMsg.style.display = 'none';

        if (!apiKey) {
            errorMsg.textContent = "Please enter your Gemini API Key.";
            errorMsg.style.display = 'block';
            return;
        }

        if (!userAnswer) {
            errorMsg.textContent = "Please enter an answer.";
            errorMsg.style.display = 'block';
            return;
        }

        // Save API Key
        localStorage.setItem('gemini_api_key', apiKey);

        // Loading State
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <span style="display: inline-block; animation: spin 1s linear infinite; margin-right: 0.5rem;">⟳</span>
            Analyzing with Gemini...
        `;

        try {
            const result = await gradeAnswerWithGemini(apiKey, randomQuestion.question, randomQuestion.answer, userAnswer);

            // Show Results
            scoreValue.textContent = result.score;
            feedbackText.innerHTML = marked.parse(result.feedback); // Assuming marked is available or just text
            resultContainer.style.display = 'block';

            // Scroll to result
            resultContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } catch (error) {
            console.error(error);
            errorMsg.textContent = "Error connecting to Gemini API. Please check your key and try again.";
            errorMsg.style.display = 'block';
        } finally {
            // Reset Button
            submitBtn.innerHTML = 'Submit Answer';
            submitBtn.disabled = false;
        }
    });

    tryAgainBtn.addEventListener('click', () => {
        renderWrittenTest(container);
    });
}

async function gradeAnswerWithGemini(apiKey, question, correctAnswer, userAnswer) {
    const prompt = `
        You are a strict DMV driving instructor. Grade the student's answer to the following question.
        
        Question: "${question}"
        Correct Answer: "${correctAnswer}"
        Student Answer: "${userAnswer}"
        
        Provide a JSON response with:
        1. "score": A number between 0 and 100 representing the accuracy.
        2. "feedback": A brief, constructive explanation of the score and what they missed, if anything.
        
        Return ONLY the JSON.
    `;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            contents: [{
                parts: [{ text: prompt }]
            }]
        })
    });

    if (!response.ok) {
        throw new Error('API Request Failed');
    }

    const data = await response.json();
    const text = data.candidates[0].content.parts[0].text;

    // Clean up markdown code blocks if present
    const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(jsonString);
}
