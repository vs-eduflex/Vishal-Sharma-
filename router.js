import { HomePage } from '../pages/home.js';
import { CoursesPage } from '../pages/courses.js';
import { CourseDetailPage } from '../pages/courseDetail.js';
import { DashboardPage } from '../pages/dashboard.js';
import { BookingPage } from '../pages/booking.js';
import { ContactPage } from '../pages/contact.js';
import { renderHeader } from '../components/header.js';

const routes = {
    '': HomePage,
    '#home': HomePage,
    '#courses': CoursesPage,
    '#course': CourseDetailPage,
    '#dashboard': DashboardPage,
    '#booking': BookingPage,
    '#contact': ContactPage
};

const root = document.getElementById('root');

/**
 * Renders the page content based on the current URL hash.
 */
async function router() {
    const hash = window.location.hash.split('?')[0] || '#home';
    const pageKey = hash.startsWith('#course') ? '#course' : hash; // Handle course detail pages
    
    const page = routes[pageKey] || (() => `<div>Page not found</div>`);
    
    // Clear previous content
    root.innerHTML = '';
    
    // Render the new page
    root.innerHTML = await page();

    // Re-render header to update auth state
    renderHeader();

    // Attach event listeners for the newly rendered page
    // Each page component should export an `attachListeners` function
    const pageModule = await import(`../pages/${(pageKey.slice(1) || 'home')}.js`);
    if (pageModule.attachListeners) {
        pageModule.attachListeners();
    }
    
    window.scrollTo(0, 0);
}

/**
 * Initializes the router and sets up event listeners.
 */
export function initRouter() {
    window.addEventListener('hashchange', router);
    router(); // Initial route
}

/**
 * Navigates to a new route.
 * @param {string} path - The path to navigate to (e.g., '#courses').
 */
export function navigate(path) {
    window.location.hash = path;
}


