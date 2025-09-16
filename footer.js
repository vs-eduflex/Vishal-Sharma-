export function Footer() {
    return `
        <div class="container app-footer-inner">
            <p>&copy; ${new Date().getFullYear()} EduFlex. All rights reserved.</p>
            <nav>
                <ul class="footer-links" style="display: flex; gap: 16px;">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#courses">Courses</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>
        </div>
    `;
}


