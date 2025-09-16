import { getCurrentUser } from '../utils/auth.js';
import { navigate } from '../utils/router.js';
import { StudentDashboard } from '../components/dashboardStudent.js';
import { TeacherDashboard } from '../components/dashboardTeacher.js';

export function DashboardPage() {
    const user = getCurrentUser();

    if (!user) {
        // This should not happen if routes are protected, but as a fallback:
        navigate('#home');
        return `<div>Redirecting...</div>`;
    }

    if (user.role === 'student') {
        return StudentDashboard(user);
    } else if (user.role === 'teacher') {
        return TeacherDashboard(user);
    } else {
        return `<div>Unknown user role.</div>`;
    }
}

export function attachListeners() {
    // Listeners for dashboard components can be attached here if needed
}


