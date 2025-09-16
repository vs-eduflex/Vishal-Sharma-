import { db } from './storage.js';
import { navigate } from './router.js';

let currentUser = null;

/**
 * Initializes authentication, checking for a logged-in user in session storage.
 */
export function initAuth() {
    const user = sessionStorage.getItem('currentUser');
    if (user) {
        currentUser = JSON.parse(user);
    }
}

export function getCurrentUser() {
    return currentUser;
}

/**
 * Handles user sign up.
 * @param {string} name 
 * @param {string} email 
 * @param {string} password 
 * @returns {object} { success, message }
 */
export function signUp(name, email, password) {
    if (db.users.findBy('email', email)) {
        return { success: false, message: 'An account with this email already exists.' };
    }
    const newUser = db.users.create({
        name,
        email,
        password, // In a real app, this should be hashed!
        role: 'student',
        enrolledCourses: [],
        payments: [],
        bookings: []
    });
    
    // Automatically log in the new user
    logIn(email, password);
    
    return { success: true, message: 'Account created successfully!' };
}

/**
 * Handles user log in.
 * @param {string} email 
 * @param {string} password 
 * @returns {object} { success, message }
 */
export function logIn(email, password) {
    const user = db.users.findBy('email', email);
    if (user && user.password === password) {
        currentUser = user;
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        return { success: true };
    }
    return { success: false, message: 'Invalid email or password.' };
}

/**
 * Handles user log out.
 */
export function logOut() {
    currentUser = null;
    sessionStorage.removeItem('currentUser');
    navigate('#home'); // Redirect to home page
}

/*
// ========================================================================
// OPTIONAL: FIREBASE AUTH IMPLEMENTATION
// To use Firebase, uncomment this section and comment out the local one.
// ========================================================================
export function initAuth() {
    // Initialize Firebase (add your config here or in a separate file)
    // const firebaseConfig = { ... };
    // if (!firebase.apps.length) {
    //     firebase.initializeApp(firebaseConfig);
    // }

    // firebase.auth().onAuthStateChanged(user => {
    //     if (user) {
    //         // Fetch user profile from Firestore to get role, etc.
    //         db.users.findBy('id', user.uid).then(profile => {
    //             currentUser = { ...user, ...profile };
    //         });
    //     } else {
    //         currentUser = null;
    //     }
    // });
}

export async function signUp(name, email, password) {
    // try {
    //     const userCredential = await firebase.auth().createUserWithEmailAndPassword(email, password);
    //     const user = userCredential.user;
    //     // Create user profile in Firestore
    //     await db.users.save({ id: user.uid, name, email, role: 'student' });
    //     return { success: true };
    // } catch (error) {
    //     return { success: false, message: error.message };
    // }
}

// ... etc. for logIn, logOut, etc.
*/


