// Mock database using localStorage

const MOCK_COURSES = [
    { id: 'c1', title: 'Introduction to Web Development', teacher: 'Alex Doe', level: 'Beginner', price: 49.99, description: 'Learn the fundamentals of HTML, CSS, and JavaScript to build your first website.', syllabus: [{title: 'Week 1: HTML Basics'}, {title: 'Week 2: CSS Styling'}, {title: 'Week 3: JavaScript Fundamentals'}] },
    { id: 'c2', title: 'Advanced JavaScript', teacher: 'Jane Smith', level: 'Intermediate', price: 99.99, description: 'Dive deep into modern JavaScript concepts like async/await, modules, and functional programming.', syllabus: [{title: 'Module 1: ES6+ Features'}, {title: 'Module 2: Asynchronous JS'}, {title: 'Module 3: Project Work'}] },
    { id: 'c3', title: 'React for Beginners', teacher: 'Alex Doe', level: 'Beginner', price: 79.99, description: 'Get started with the most popular frontend library to build interactive user interfaces.', syllabus: [{title: 'Part 1: Components & Props'}, {title: 'Part 2: State & Lifecycle'}, {title: 'Part 3: Hooks'}]},
];

const MOCK_USERS = [
    { id: 'u1', email: 'teacher@example.com', password: 'password', role: 'teacher', name: 'Alex Doe' },
    { id: 'u2', email: 'student@example.com', password: 'password', role: 'student', name: 'Sam Student', enrolledCourses: [], payments: [], bookings: [] }
];

/**
 * Initializes the mock database in localStorage if it doesn't exist.
 */
export function initDB() {
    if (!localStorage.getItem('courses')) {
        localStorage.setItem('courses', JSON.stringify(MOCK_COURSES));
    }
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify(MOCK_USERS));
    }
}

// --- DB Access Functions ---

export const db = {
    users: {
        getAll: () => JSON.parse(localStorage.getItem('users')) || [],
        findBy: (key, value) => db.users.getAll().find(user => user[key] === value),
        save: (user) => {
            const users = db.users.getAll();
            const existingIndex = users.findIndex(u => u.id === user.id);
            if (existingIndex > -1) {
                users[existingIndex] = user;
            } else {
                users.push(user);
            }
            localStorage.setItem('users', JSON.stringify(users));
        },
        create: (data) => {
             const users = db.users.getAll();
             const newUser = { id: `u${Date.now()}`, ...data };
             users.push(newUser);
             localStorage.setItem('users', JSON.stringify(users));
             return newUser;
        }
    },
    courses: {
        getAll: () => JSON.parse(localStorage.getItem('courses')) || [],
        findById: (id) => db.courses.getAll().find(course => course.id === id),
    },
    bookings: {
        create: (userId, booking) => {
            const user = db.users.findBy('id', userId);
            if(user) {
                if(!user.bookings) user.bookings = [];
                user.bookings.push({id: `b${Date.now()}`, ...booking});
                db.users.save(user);
            }
        }
    }
};

/*
// ========================================================================
// OPTIONAL: FIREBASE IMPLEMENTATION
// To use Firebase, uncomment this section, comment out the localStorage
// implementation above, and include the Firebase SDK in index.html.
// ========================================================================

let firestore;

export function initDB() {
    // This assumes Firebase is initialized in auth.js or another central file.
    if (firebase.apps.length) {
        firestore = firebase.firestore();
        // You might want to seed the database on first run here.
    } else {
        console.error("Firebase not initialized. Cannot use Firestore DB.");
    }
}

export const db = {
    users: {
        findBy: async (key, value) => {
            if (!firestore) return null;
            const snapshot = await firestore.collection('users').where(key, '==', value).limit(1).get();
            if (snapshot.empty) return null;
            return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() };
        },
        save: async (user) => {
            if (!firestore) return;
            const { id, ...data } = user;
            await firestore.collection('users').doc(id).set(data, { merge: true });
        },
        // ... other methods converted to async Firestore calls
    },
    courses: {
        getAll: async () => {
            if (!firestore) return [];
            const snapshot = await firestore.collection('courses').get();
            return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        },
        findById: async (id) => {
            if (!firestore) return null;
            const doc = await firestore.collection('courses').doc(id).get();
            return doc.exists ? { id: doc.id, ...doc.data() } : null;
        }
    }
    // ... other collections
};
*/


