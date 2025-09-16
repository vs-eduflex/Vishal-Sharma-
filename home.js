import { db } from '../utils/storage.js';
import { CourseCard } from '../components/courseCard.js';
import { openAuthModal } from '../components/authModal.js';

export function HomePage() {
    const courses = db.courses.getAll().slice(0, 3); // Show first 3 courses

    return `
        <section class="hero" style="background: linear-gradient(to right, #4f46e5, #7c3aed); color: white; text-align: center; padding: 100px 0;">
            <div class="container">
                <h1 class="fade-in" style="font-size: 3rem;">Flexible Learning, Brighter Future</h1>
                <p class="fade-in" style="font-size: 1.25rem; opacity: 0.9; margin-bottom: 32px;">Master new skills with expert-led online courses.</p>
                <button id="book-demo-btn" class="btn btn-secondary slide-in-up">Book a Free Demo</button>
            </div>
        </section>

        <section id="courses-preview" class="section">
            <div class="container">
                <h2 style="text-align: center;">Popular Courses</h2>
                <div class="grid grid-cols-3">
                    ${courses.map(course => CourseCard(course)).join('')}
                </div>
                <div style="text-align: center; margin-top: 32px;">
                    <a href="#courses" class="btn btn-primary">View All Courses</a>
                </div>
            </div>
        </section>

        <section id="about" class="section" style="background: var(--surface-color);">
             <div class="container" style="text-align: center;">
                <h2>Why Choose EduFlex?</h2>
                <p style="max-width: 700px; margin: 0 auto;">We offer a personalized learning experience with flexible schedules, expert instructors, and a supportive community to help you achieve your goals.</p>
            </div>
        </section>
    `;
}

export function attachListeners() {
    const bookDemoBtn = document.getElementById('book-demo-btn');
    if (bookDemoBtn) {
        bookDemoBtn.addEventListener('click', () => {
           // This would ideally open the booking modal
           alert('Booking functionality coming soon!');
        });
    }
}


