/* ============================================
   CONTACT PAGE - VITICARE
   Contact form handling
   ============================================ */

const ContactPage = {
    form: null,
    submitBtn: null,
    isSubmitting: false,

    init() {
        this.form = document.getElementById('contact-form');
        if (!this.form) return;

        this.submitBtn = this.form.querySelector('button[type="submit"]');
        this.bindEvents();
    },

    bindEvents() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
    },

    async handleSubmit() {
        if (this.isSubmitting) return;

        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData.entries());

        // Validate
        if (!data.name || !data.email || !data.subject || !data.message) {
            Toast.warning('Please fill in all fields');
            return;
        }

        if (!Utils.isValidEmail(data.email)) {
            Toast.error('Please enter a valid email address');
            return;
        }

        this.isSubmitting = true;
        this.setLoadingState(true);

        try {
            const response = await fetch(this.form.action, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok && result.success) {
                Toast.success(result.message || 'Message sent successfully!');
                this.form.reset();
            } else {
                throw new Error(result.message || 'Failed to send message');
            }
        } catch (error) {
            console.error('Contact form error:', error);
            Toast.error(error.message || 'Something went wrong. Please try again.');
        } finally {
            this.isSubmitting = false;
            this.setLoadingState(false);
        }
    },

    setLoadingState(isLoading) {
        if (isLoading) {
            this.submitBtn.disabled = true;
            this.submitBtn.innerHTML = `
                <svg class="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
                    <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
                </svg>
                Sending...
            `;
        } else {
            this.submitBtn.disabled = false;
            this.submitBtn.textContent = 'Send Message';
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    ContactPage.init();
});