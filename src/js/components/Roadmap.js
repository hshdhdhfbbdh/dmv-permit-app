import { icons } from '../icons.js';

export function renderRoadmap(container) {
    // Steps data
    const steps = [
        {
            id: 1,
            title: "Prepare for the Permit Test",
            description: "Study the California Driver Handbook, take practice tests, and learn road signs.",
            icon: icons.book,
            completed: true // Default for demo
        },
        {
            id: 2,
            title: "Apply for a Permit",
            description: "Complete the application (DL 44), pay the fee, and provide necessary documents (Identity, SSN, Residency).",
            icon: icons.card,
            completed: false
        },
        {
            id: 3,
            title: "Pass the Knowledge Test",
            description: "Take the written test at the DMV. You have 3 chances to pass.",
            icon: icons.check,
            completed: false
        },
        {
            id: 4,
            title: "Practice Driving",
            description: "If under 18, practice for 6 months with a licensed adult (50 hours total, 10 at night).",
            icon: icons.car,
            completed: false
        },
        {
            id: 5,
            title: "Take the Behind-the-Wheel Test",
            description: "Schedule and pass the driving test to demonstrate your safe driving skills.",
            icon: icons.map,
            completed: false
        },
        {
            id: 6,
            title: "Get Your License",
            description: "Receive your interim license, followed by your official card in the mail!",
            icon: icons.trophy,
            completed: false
        }
    ];

    function render() {
        container.innerHTML = `
            <section class="roadmap-section animate-fade-in" style="padding: 2rem 0;">
                <div class="container">
                    <div style="text-align: center; margin-bottom: 3rem;">
                        <h2 class="animate-slide-up" style="font-size: 2.5rem; margin-bottom: 1rem;">Your Journey to a License</h2>
                        <p class="animate-slide-up stagger-1" style="color: var(--text-secondary); max-width: 600px; margin: 0 auto;">
                            Track your progress from learner's permit to full driver's license.
                        </p>
                    </div>

                    <div class="timeline" style="max-width: 800px; margin: 0 auto; position: relative; padding-left: 2rem;">
                        <!-- Vertical Line -->
                        <div style="position: absolute; left: 2rem; top: 0; bottom: 0; width: 4px; background: var(--border-color); border-radius: var(--radius-full);"></div>

                        ${steps.map((step, index) => `
                            <div class="timeline-item animate-slide-in-right stagger-${(index % 3) + 1}" style="position: relative; margin-bottom: 3rem; padding-left: 3rem;">
                                <!-- Marker -->
                                <div class="marker ${step.completed ? 'completed' : ''}" style="
                                    position: absolute;
                                    left: 0.8rem;
                                    top: 0;
                                    width: 2.5rem;
                                    height: 2.5rem;
                                    background: ${step.completed ? 'var(--success-color)' : 'var(--surface-color)'};
                                    border: 4px solid ${step.completed ? 'var(--success-color)' : 'var(--border-color)'};
                                    border-radius: 50%;
                                    z-index: 1;
                                    display: flex;
                                    align-items: center;
                                    justify-content: center;
                                    color: ${step.completed ? 'white' : 'transparent'};
                                    font-weight: bold;
                                    transition: all 0.3s;
                                    cursor: pointer;
                                " data-id="${step.id}">
                                    ${icons.check}
                                </div>

                                <div class="card" style="padding: 1.5rem; border-left: 4px solid ${step.completed ? 'var(--success-color)' : 'var(--primary-color)'};">
                                    <div style="display: flex; align-items: start; gap: 1rem; margin-bottom: 0.5rem;">
                                        <div style="color: var(--primary-color);">${step.icon}</div>
                                        <div>
                                            <h3 style="font-size: 1.25rem; font-weight: 600; color: ${step.completed ? 'var(--text-primary)' : 'var(--text-primary)'}; text-decoration: ${step.completed ? 'line-through' : 'none'}; opacity: ${step.completed ? '0.7' : '1'};">
                                                ${step.title}
                                            </h3>
                                            <p style="color: var(--text-secondary); margin-top: 0.5rem;">${step.description}</p>
                                        </div>
                                    </div>
                                    <button class="btn btn-sm toggle-btn" data-id="${step.id}" style="
                                        margin-top: 1rem;
                                        background: ${step.completed ? 'var(--border-color)' : 'var(--primary-light)'};
                                        color: ${step.completed ? 'var(--text-secondary)' : 'white'};
                                        font-size: 0.875rem;
                                        padding: 0.5rem 1rem;
                                        border: none;
                                        border-radius: var(--radius-sm);
                                    ">
                                        ${step.completed ? 'Mark Incomplete' : 'Mark Complete'}
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
        `;

        container.querySelectorAll('.toggle-btn, .marker').forEach(el => {
            el.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.dataset.id);
                const step = steps.find(s => s.id === id);
                if (step) {
                    step.completed = !step.completed;
                    render();
                }
            });
        });
    }

    render();
}
