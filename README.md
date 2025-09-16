l# Frontend-Only Tutoring Website

This is a complete, serverless, frontend-only tutoring website designed to run anywhere, including mobile code editors like **WebCode** on Android. It uses only HTML, CSS, and modern JavaScript (ES Modules).

## Features

- **No Backend Needed:** Runs entirely in the browser.
- **Persistent Data:** Uses `localStorage` to save user accounts, enrollments, and bookings.
- **Mock Payment Flow:** Simulate course enrollments without a real payment gateway.
- **Modular & Clean Code:** Organized into components, pages, and utilities using ES Modules.
- **Responsive Design:** Mobile-first and looks great on all screen sizes.
- **Ready for Expansion:** Includes commented-out code and instructions for integrating services like Firebase, Stripe, and EmailJS.

## How to Run in WebCode (Android)

1.  Create a new folder named `frontend` on your device.
2.  Copy all the files from the project into this `frontend` folder, maintaining the directory structure (e.g., `src/pages`, `public/`).
3.  Open the WebCode app.
4.  Use the file explorer inside WebCode to navigate to the `frontend` folder.
5.  Tap on `index.html` to open it.
6.  Press the "Play" (▶️) button to run the project.

## How to Run in a Desktop Browser

1.  Download and extract all the project files into a single `frontend` folder.
2.  Open the `index.html` file in a modern web browser like Chrome, Firefox, or Edge.

## Optional: Enabling Firebase Integration

This project is pre-configured to work with Firebase for authentication and database storage. By default, it's disabled and uses `localStorage`.

To enable it:
1.  **Create a Firebase Project:** Go to the [Firebase Console](https://console.firebase.google.com/), create a new project, and create a new Web App.
2.  **Get Config Keys:** Copy your Firebase configuration keys.
3.  **Update `.env`:** Paste your keys into a `.env` file (or directly in `index.html` for a quick test).
4.  **Uncomment Code:**
    * In `index.html`, uncomment the Firebase SDK script tags.
    * In `src/utils/auth.js` and `src/utils/storage.js`, follow the comments to uncomment the Firebase-specific code blocks and comment out the `localStorage` versions.

## Deploying to the Web

Since this is a static website, you can deploy it for free on services like:
- Netlify
- Vercel
- GitHub Pages

Simply upload the `frontend` folder to one of these services. If you enable Firebase, make sure to configure the authorized domains in your Firebase project settings.
