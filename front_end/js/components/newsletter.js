/* ============================================
   NEWSLETTER COMPONENT - VITICARE
   Newsletter subscription form handling
   ============================================ */

const Newsletter = {
    form: null,
    emailInput: null,
    submitBtn: null,
    isSubmitting: false,

    /**
     * Initialize newsletter form
     */
    init() {
        this.form = document.getElementById('newsletter-form');
        
        if (!this.form) return;

        this.emailInput = this.form.querySelector('input[type="email"]');
        this.submitBtn = this.form.querySelector('button[type="submit"]');
        
        this.bindEvents();
    },

    /**
     * Bind event listeners
     */
    bindEvents() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });

        // Real-time validation
        this.emailInput.addEventListener('input', () => {
            this.validateEmail();
        });

        this.emailInput.addEventListener('blur', () => {
            this.validateEmail();
        });
    },

    /**
     * Validate email input
     * @returns {boolean} Whether email is valid
     */
    validateEmail() {
        const email = this.emailInput.value.trim();
        const isValid = Utils.isValidEmail(email);
        
        this.emailInput.classList.toggle('error', !isValid && email.length > 0);
        
        return isValid;
    },

    /**
     * Handle form submission
     */
    async handleSubmit() {
        if (this.isSubmitting) return;

        const email = this.emailInput.value.trim();

        // Validate
        if (!email) {
            Toast.show('Please enter your email address', 'warning');
            this.emailInput.focus();
            return;
        }

        if (!Utils.isValidEmail(email)) {
            Toast.show('Please enter a valid email address', 'error');
            this.emailInput.focus();
            return;
        }

        // Submit
        this.isSubmitting = true;
        this.setLoadingState(true);

        try {
            const response = await fetch(this.form.action, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (response.ok && data.success) {
                Toast.show('Thank you for subscribing!', 'success');
                this.form.reset();
            } else {
                throw new Error(data.message || 'Subscription failed');
            }
        } catch (error) {
            console.error('Newsletter subscription error:', error);
            Toast.show(error.message || 'Something went wrong. Please try again.', 'error');
        } finally {
            this.isSubmitting = false;
            this.setLoadingState(false);
        }
    },

    /**
     * Set loading state on submit button
     * @param {boolean} isLoading - Whether form is loading
     */
    setLoadingState(isLoading) {
        if (isLoading) {
            this.submitBtn.disabled = true;
            this.submitBtn.innerHTML = `
                <svg class="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
                    <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
                </svg>
                Subscribing...
            `;
        } else {
            this.submitBtn.disabled = false;
            this.submitBtn.textContent = 'Subscribe';
        }
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Newsletter.init();
});

// Export for use in other modules
window.Newsletter = Newsletter;