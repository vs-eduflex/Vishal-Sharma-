import { db } from './storage.js';
import { getCurrentUser } from './auth.js';

/**
 * Simulates a mock payment process.
 * @param {object} course 
 * @returns {Promise<object>} A promise that resolves with the payment result.
 */
export function processMockPayment(course) {
    return new Promise((resolve) => {
        const user = getCurrentUser();
        if (!user) {
            resolve({ success: false, message: 'You must be logged in to enroll.' });
            return;
        }

        setTimeout(() => {
            // Update user data in our mock DB
            const updatedUser = db.users.findBy('id', user.id);
            if (!updatedUser.enrolledCourses.includes(course.id)) {
                updatedUser.enrolledCourses.push(course.id);
            }
            const paymentRecord = {
                id: `pay_${Date.now()}`,
                courseId: course.id,
                courseTitle: course.title,
                amount: course.price,
                date: new Date().toISOString(),
                status: 'succeeded'
            };
            if(!updatedUser.payments) updatedUser.payments = [];
            updatedUser.payments.push(paymentRecord);
            db.users.save(updatedUser);

            // Update session storage
            sessionStorage.setItem('currentUser', JSON.stringify(updatedUser));

            resolve({ success: true, message: 'Enrollment successful!', receipt: paymentRecord });
        }, 1500); // Simulate network delay
    });
}


