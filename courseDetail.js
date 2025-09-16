import { db } from '../utils/storage.js';
import { getCurrentUser } from '../utils/auth.js';
import { openPaymentModal } from '../components/paymentModal.js';
import { openAuthModal } from '../components/authModal.js';

let course;

export function CourseDetailPage() {
    const params = new URLSearchParams(window.location.hash.split('?')[1]);
    const courseId = params.get('id');
    course = db.courses.findById(courseId);

    if (!course) {
        return `<div class="container section"><p>Course not found.</p></div>`;
    }

    const user = getCurrentUser();
    const isEnrolled = user && user.enrolledCourses && user.enrolledCourses.includes(courseId);

    return `
        <section class="section">
            <div class="container">
                <div class="grid grid-cols-2" style="align-items: center;">
                    <div>
                        <img src="https://via.placeholder.com/600x400.png/4F46E5/FFFFFF?text=${course.title.replace(' ', '+')}" alt="${course.title}" style="border-radius: var(--border-radius-lg);">
                    </div>
                    <div>
                        <span style="background: #E0E7FF; color: var(--primary-color); padding: 4px 8px; border-radius: 99px; font-size: 0.8rem;">${course.level}</span>
                        <h1 style="margin-top: 16px;">${course.title}</h1>
                        <p>${course.description}</p>
                        <p><strong>Instructor:</strong> ${course.teacher}</p>
                        <p style="font-size: 2rem; font-weight: 700; color: var(--primary-color);">$${course.price}</p>
                        ${isEnrolled 
                            ? `<button class="btn btn-primary" disabled>Already Enrolled</button>`
                            : `<button id="enroll-btn" class="btn btn-primary">Enroll Now</button>`
                        }
                    </div>
                </div>

                <div class="syllabus" style="margin-top: 64px;">
                    <h2>Syllabus</h2>
                    <div id="accordion">
                        ${course.syllabus.map((item, index) => `
                            <div class="accordion-item">
                                <button class="accordion-header">
                                    <span>${item.title}</span>
                                    <span>&#9660;</span>
                                </button>
                                <div class="accordion-content">
                                    <p>Detailed content for ${item.title} goes here. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </section>
    `;
}

export function attachListeners() {
    if (!course) return;

    // Accordion Logic
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            item.classList.toggle('active');
        });
    });

    // Enrollment Logic
    const enrollBtn = document.getElementById('enroll-btn');
    if (enrollBtn) {
        enrollBtn.addEventListener('click', () => {
            const user = getCurrentUser();
            if (user) {
                openPaymentModal(course);
            } else {
                openAuthModal();
            }
        });
    }
}


