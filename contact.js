export function ContactPage() {
    return `
        <section class="section">
            <div class="container" style="max-width: 600px; text-align: center;">
                <h1>Contact Us</h1>
                <p>Have questions? We'd love to hear from you. Fill out the form below.</p>
                <form id="contact-form" style="text-align: left;">
                    <div class="form-group">
                        <label for="contact-name" class="form-label">Name</label>
                        <input type="text" id="contact-name" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label for="contact-email" class="form-label">Email</label>
                        <input type="email" id="contact-email" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label for="contact-message" class="form-label">Message</label>
                        <textarea id="contact-message" class="form-control" rows="5" required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%;">Send Message</button>
                </form>
            </div>
        </section>
    `;
}

export function attachListeners() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app, this would use a service like EmailJS.
            // For this demo, we just show an alert.
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }
}


