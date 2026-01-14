/* ============================================
   EVENTS PAGE - VITICARE
   Countdown timer for World Vitiligo Day
   ============================================ */

const EventsPage = {
    init() {
        this.startCountdown();
    },

    startCountdown() {
        const updateCountdown = () => {
            const now = new Date();
            const currentYear = now.getFullYear();
            
            // World Vitiligo Day is June 25
            let wvdDate = new Date(currentYear, 5, 25); // Month is 0-indexed
            
            // If this year's WVD has passed, use next year
            if (now > wvdDate) {
                wvdDate = new Date(currentYear + 1, 5, 25);
            }

            const diff = wvdDate - now;
            
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

            const daysEl = document.getElementById('countdown-days');
            const hoursEl = document.getElementById('countdown-hours');
            const minutesEl = document.getElementById('countdown-minutes');

            if (daysEl) daysEl.textContent = days;
            if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
            if (minutesEl) minutesEl.textContent = minutes.toString().padStart(2, '0');
        };

        // Update immediately and then every minute
        updateCountdown();
        setInterval(updateCountdown, 60000);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    EventsPage.init();
});