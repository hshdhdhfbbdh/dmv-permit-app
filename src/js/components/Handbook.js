import { icons } from '../icons.js';

export function renderHandbook(container) {
    container.innerHTML = `
        <section class="handbook-section animate-fade-in" style="padding: 2rem 0;">
            <div class="container">
                <div style="text-align: center; margin-bottom: 3rem;">
                    <h2 class="animate-slide-up" style="font-size: 2.5rem; margin-bottom: 1rem;">2025 California Driver Handbook</h2>
                    <p class="animate-slide-up stagger-1" style="color: var(--text-secondary); max-width: 600px; margin: 0 auto;">
                        The official guide to the rules of the road. Master these sections to pass your permit test.
                    </p>
                </div>

                <div class="handbook-grid animate-slide-up stagger-2" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem;">
                    <!-- Section 1 -->
                    <div class="card handbook-card" style="cursor: pointer;">
                        <div style="color: var(--primary-color); margin-bottom: 1rem;">${icons.stop}</div>
                        <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem;">Traffic Signs & Signals</h3>
                        <p style="color: var(--text-secondary); font-size: 0.875rem;">Learn the meanings of regulatory, warning, and guide signs.</p>
                    </div>

                    <!-- Section 2 -->
                    <div class="card handbook-card" style="cursor: pointer;">
                        <div style="color: var(--accent-color); margin-bottom: 1rem;">${icons.car}</div>
                        <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem;">Vehicle Control</h3>
                        <p style="color: var(--text-secondary); font-size: 0.875rem;">Steering, signaling, and controlling your speed.</p>
                    </div>

                    <!-- Section 3 -->
                    <div class="card handbook-card" style="cursor: pointer;">
                        <div style="color: var(--success-color); margin-bottom: 1rem;">${icons.map}</div>
                        <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem;">Right of Way</h3>
                        <p style="color: var(--text-secondary); font-size: 0.875rem;">Understanding intersections, pedestrians, and merging.</p>
                    </div>

                    <!-- Section 4 -->
                    <div class="card handbook-card" style="cursor: pointer;">
                        <div style="color: var(--error-color); margin-bottom: 1rem;">${icons.alert}</div>
                        <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem;">Safe Driving Practices</h3>
                        <p style="color: var(--text-secondary); font-size: 0.875rem;">Distracted driving, alcohol/drugs, and emergencies.</p>
                    </div>
                    
                    <!-- Section 5 -->
                    <div class="card handbook-card" style="cursor: pointer;">
                        <div style="color: var(--primary-color); margin-bottom: 1rem;">${icons.car}</div>
                        <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem;">Parking</h3>
                        <p style="color: var(--text-secondary); font-size: 0.875rem;">Hill parking, colored curbs, and illegal parking zones.</p>
                    </div>

                    <!-- Section 6 -->
                    <div class="card handbook-card" style="cursor: pointer;">
                        <div style="color: var(--text-primary); margin-bottom: 1rem;">${icons.book}</div>
                        <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem;">DMV Procedures</h3>
                        <p style="color: var(--text-secondary); font-size: 0.875rem;">Licensing requirements, insurance, and registration.</p>
                    </div>
                </div>
                
                <div style="margin-top: 3rem; text-align: center;">
                    <a href="https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/" target="_blank" class="btn btn-primary">
                        View Full Official PDF
                    </a>
                </div>
            </div>
        </section>
    `;
}
