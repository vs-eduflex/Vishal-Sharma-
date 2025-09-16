export function TeacherDashboard(user) {
    return `
        <section class="section">
            <div class="container">
                <h1>Welcome, ${user.name}!</h1>
                <p>This is your teacher dashboard.</p>
                <div class="card">
                    <div class="card-body">
                        <h3>Upcoming Classes (Demo)</h3>
                        <p>This is a placeholder for your teaching schedule.</p>
                    </div>
                </div>
            </div>
        </section>
    `;
}


