/**
 * Renders a course card component.
 * @param {object} course - The course object.
 * @returns {string} The HTML string for the course card.
 */
export function CourseCard(course) {
    return `
        <a href="#course?id=${course.id}" class="card course-card">
            <img src="https://via.placeholder.com/400x200.png/4F46E5/FFFFFF?text=EduFlex" alt="${course.title}" class="card-img-top">
            <div class="card-body">
                <h3 class="card-title">${course.title}</h3>
                <p class="card-text">Taught by ${course.teacher}</p>
                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 16px;">
                    <span style="font-weight: 600; color: var(--primary-color);">$${course.price}</span>
                    <span style="background: #E0E7FF; color: var(--primary-color); padding: 4px 8px; border-radius: 99px; font-size: 0.8rem;">${course.level}</span>
                </div>
            </div>
        </a>
    `;
}


