import { getCurrentUser, logOut } from '../utils/auth.js';
import { openAuthModal } from './authModal.js';

export function Header() {
    return `
        <div class="container app-header-inner">
            <a href="#home" class="logo">
                <img src="./public/logo.svg" alt="EduFlex Logo">
                <span class="logo-text">EduFlex</span>
            </a>
            <nav class="main-nav">
                <ul id="nav-links"></ul>
            </nav>
            <div id="auth-buttons"></div>
        </div>
    `;
}

export function renderHeader() {
    const user = getCurrentUser();
    const navLinksContainer = document.getElementById('nav-links');
    const authButtonsContainer = document.getElementById('auth-buttons');

    const navLinks = `
        <li><a href="#home">Home</a></li>
        <li><a href="#courses">Courses</a></li>
        ${user ? `<li><a href="#dashboard">Dashboard</a></li>` : ''}
        <li><a href="#contact">Contact</a></li>
    `;

    const authButtons = user
        ? `<button id="logout-btn" class="btn btn-outline">Log Out</button>`
        : `<button id="login-btn" class="btn btn-primary">Log In / Sign Up</button>`;

    navLinksContainer.innerHTML = navLinks;
    authButtonsContainer.innerHTML = authButtons;

    attachHeaderListeners();
}

function attachHeaderListeners() {
    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => openAuthModal());
    }

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            logOut();
            renderHeader(); // Re-render header after logout
        });
    }
}


