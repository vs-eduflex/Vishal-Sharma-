import { db } from '../utils/storage.js';
import { CourseCard } from '../components/courseCard.js';

let allCourses = [];
let filteredCourses = [];

export function CoursesPage() {
    allCourses = db.courses.getAll();
    filteredCourses = [...allCourses];

    return `
        <section class="section">
            <div class="container">
                <h1 style="text-align: center; margin-bottom: 32px;">Our Courses</h1>
                
                <div class="filters" style="display: flex; gap: 16px; margin-bottom: 32px; flex-wrap: wrap;">
                    <input type="text" id="search-filter" placeholder="Search by title..." class="form-control" style="flex-grow: 1;">
                    <select id="level-filter" class="form-control" style="width: auto;">
                        <option value="all">All Levels</option>
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                    </select>
                </div>

                <div id="course-list" class="grid grid-cols-3">
                    ${filteredCourses.length > 0 ? filteredCourses.map(course => CourseCard(course)).join('') : '<p>No courses found.</p>'}
                </div>
            </div>
        </section>
    `;
}

function applyFilters() {
    const searchTerm = document.getElementById('search-filter').value.toLowerCase();
    const level = document.getElementById('level-filter').value;

    filteredCourses = allCourses.filter(course => {
        const titleMatch = course.title.toLowerCase().includes(searchTerm);
        const levelMatch = level === 'all' || course.level === level;
        return titleMatch && levelMatch;
    });

    renderCourseList();
}

function renderCourseList() {
    const courseListContainer = document.getElementById('course-list');
    if (filteredCourses.length > 0) {
        courseListContainer.innerHTML = filteredCourses.map(course => CourseCard(course)).join('');
    } else {
        courseListContainer.innerHTML = '<p>No courses match your criteria.</p>';
    }
}

export function attachListeners() {
    document.getElementById('search-filter').addEventListener('input', applyFilters);
    document.getElementById('level-filter').addEventListener('change', applyFilters);
}


