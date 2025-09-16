import { db } from '../utils/storage.js';

export function StudentDashboard(user) {
    const enrolledCourses = db.courses.getAll().filter(c => user.enrolledCourses.includes(c.id));
    
    return `
        <section class="section">
            <div class="container">
                <h1>Welcome, ${user.name}!</h1>
                <p>Here's your student dashboard.</p>
                
                <div class="dashboard-content grid grid-cols-2">
                    <div class="card">
                        <div class="card-body">
                            <h3>My Courses</h3>
                            ${enrolledCourses.length > 0 ? `
                                <ul style="list-style: disc; padding-left: 20px;">
                                    ${enrolledCourses.map(c => `<li>${c.title}</li>`).join('')}
                                </ul>` : 
                                `<p>You haven't enrolled in any courses yet. <a href="#courses">Browse courses</a>.</p>`
                            }
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-body">
                            <h3>Payment History</h3>
                            ${user.payments && user.payments.length > 0 ? `
                                <ul style="list-style: none;">
                                    ${user.payments.map(p => `
                                        <li style="border-bottom: 1px solid var(--border-color); padding: 8px 0;">
                                            <strong>${p.courseTitle}</strong>: $${p.amount} on ${new Date(p.date).toLocaleDateString()}
                                        </li>`).join('')}
                                </ul>` : 
                                `<p>No payments found.</p>`
                            }
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
}


