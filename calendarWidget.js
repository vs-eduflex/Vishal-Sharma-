// A simple calendar widget for booking demos

const AVAILABLE_SLOTS = [
    { date: '2025-09-20', time: '10:00 AM' },
    { date: '2025-09-20', time: '02:00 PM' },
    { date: '2025-09-21', time: '11:00 AM' },
    { date: '2025-09-22', time: '04:00 PM' },
];

export function CalendarWidget() {
    return `
        <div id="calendar-widget">
            <h4>Select a time for your free demo:</h4>
            <div class="time-slots">
                ${AVAILABLE_SLOTS.map(slot => `
                    <button class="time-slot-btn" data-date="${slot.date}" data-time="${slot.time}">
                        ${new Date(slot.date).toDateString()}, ${slot.time}
                    </button>
                `).join('')}
            </div>
            <div id="booking-confirmation" style="display:none; margin-top: 16px; padding: 16px; background: #F0FDF4; border-radius: 8px; border: 1px solid #A7F3D0;"></div>
        </div>
    `;
}


