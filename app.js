import { Header } from './components/header.js';
import { Footer } from './components/footer.js';
import { initRouter } from './utils/router.js';
import { initAuth } from './utils/auth.js';
import { initDB } from './utils/storage.js';

/**
 * Main application entry point.
 */
function main() {
    // Initialize services
    initDB(); // Seed database if it's the first run
    initAuth(); // Check for existing user session

    // Render static components
    const headerContainer = document.getElementById('app-header');
    const footerContainer = document.getElementById('app-footer');
    
    headerContainer.innerHTML = Header();
    footerContainer.innerHTML = Footer();

    // Initialize the router to handle page navigation
    initRouter();
}

// Wait for the DOM to be fully loaded before running the app
document.addEventListener('DOMContentLoaded', main);


