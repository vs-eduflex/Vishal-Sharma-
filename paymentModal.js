import { processMockPayment } from '../utils/payments.js';
import { navigate } from '../utils/router.js';

const modalRoot = document.getElementById('modal-root');

export function openPaymentModal(course) {
    modalRoot.innerHTML = `
        <div class="modal-overlay" id="payment-modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2 class="modal-title">Enroll in Course</h2>
                    <button class="close-button" id="close-payment-modal">&times;</button>
                </div>
                <div id="payment-body">
                    <p>You are enrolling in:</p>
                    <h3>${course.title}</h3>
                    <p><strong>Price:</strong> $${course.price}</p>
                    <hr style="margin: 16px 0;">
                    <p>Select Payment Method:</p>
                    <div id="payment-options">
                        <button id="mock-payment-btn" class="btn btn-primary" style="width:100%; margin-bottom: 8px;">
                            Pay with Mock Demo
                        </button>
                        <button class="btn btn-outline" style="width:100%; opacity: 0.5; cursor: not-allowed;" disabled>
                            Pay with Stripe (Coming Soon)
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    attachPaymentListeners(course);
}

function attachPaymentListeners(course) {
    const overlay = document.getElementById('payment-modal-overlay');
    const closeBtn = document.getElementById('close-payment-modal');
    const mockPayBtn = document.getElementById('mock-payment-btn');
    const paymentBody = document.getElementById('payment-body');
    
    overlay.addEventListener('click', e => e.target === overlay && closeModal());
    closeBtn.addEventListener('click', closeModal);

    mockPayBtn.addEventListener('click', async () => {
        paymentBody.innerHTML = `<p style="text-align:center;">Processing payment...</p>`;
        const result = await processMockPayment(course);
        if (result.success) {
            paymentBody.innerHTML = `
                <h3 style="color: #10B981;">Enrollment Successful!</h3>
                <p>You have successfully enrolled in "${course.title}".</p>
                <p>A receipt has been added to your dashboard.</p>
                <button id="go-to-dashboard" class="btn btn-primary" style="width:100%; margin-top: 16px;">Go to Dashboard</button>
            `;
            document.getElementById('go-to-dashboard').addEventListener('click', () => {
                closeModal();
                navigate('#dashboard');
            });
        } else {
            // ... handle error
        }
    });
}

function closeModal() {
    modalRoot.innerHTML = '';
}


