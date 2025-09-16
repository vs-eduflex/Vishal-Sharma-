import { logIn, signUp } from '../utils/auth.js';
import { navigate } from '../utils/router.js';
import { renderHeader } from './header.js';

const modalRoot = document.getElementById('modal-root');
let isLoginView = true;

function render() {
    const title = isLoginView ? 'Log In' : 'Sign Up';
    const submitText = isLoginView ? 'Log In' : 'Create Account';
    const toggleText = isLoginView ? 'Don\'t have an account? Sign Up' : 'Already have an account? Log In';

    modalRoot.innerHTML = `
        <div class="modal-overlay" id="auth-modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2 class="modal-title">${title}</h2>
                    <button class="close-button" id="close-auth-modal">&times;</button>
                </div>
                <form id="auth-form">
                    ${!isLoginView ? `
                    <div class="form-group">
                        <label for="name" class="form-label">Full Name</label>
                        <input type="text" id="name" class="form-control" required>
                    </div>` : ''}
                    <div class="form-group">
                        <label for="email" class="form-label">Email Address</label>
                        <input type="email" id="email" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label for="password" class="form-label">Password</label>
                        <input type="password" id="password" class="form-control" required>
                    </div>
                    <p id="auth-error" class="error-message" style="display: none;"></p>
                    <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 8px;">${submitText}</button>
                </form>
                <p style="text-align: center; margin-top: 16px;">
                    <a href="#" id="toggle-auth-view">${toggleText}</a>
                </p>
            </div>
        </div>
    `;
    attachModalListeners();
}

function attachModalListeners() {
    document.getElementById('auth-modal-overlay').addEventListener('click', (e) => {
        if (e.target.id === 'auth-modal-overlay') closeModal();
    });
    document.getElementById('close-auth-modal').addEventListener('click', closeModal);
    document.getElementById('toggle-auth-view').addEventListener('click', (e) => {
        e.preventDefault();
        isLoginView = !isLoginView;
        render();
    });

    document.getElementById('auth-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorEl = document.getElementById('auth-error');
        errorEl.style.display = 'none';
        
        let result;
        if (isLoginView) {
            result = logIn(email, password);
        } else {
            const name = document.getElementById('name').value;
            result = signUp(name, email, password);
        }

        if (result.success) {
            closeModal();
            renderHeader(); // Update UI
            navigate('#dashboard');
        } else {
            errorEl.textContent = result.message;
            errorEl.style.display = 'block';
        }
    });
}

export function openAuthModal() {
    isLoginView = true; // Default to login view
    render();
}

export function closeModal() {
    modalRoot.innerHTML = '';
}


