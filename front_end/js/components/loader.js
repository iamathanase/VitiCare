/* ============================================
   LOADER COMPONENT - VITICARE
   Page loading animation
   ============================================ */

const Loader = {
    loader: null,
    minDisplayTime: 1500, // Minimum time to show loader
    startTime: null,

    /**
     * Initialize loader
     */
    init() {
        this.loader = document.getElementById('loader');
        if (!this.loader) return;

        this.startTime = Date.now();
        this.bindEvents();
    },

    /**
     * Bind event listeners
     */
    bindEvents() {
        // Hide loader when page is fully loaded
        window.addEventListener('load', () => {
            this.hide();
        });

        // Fallback: hide loader after max time
        setTimeout(() => {
            this.hide();
        }, 5000);
    },

    /**
     * Hide loader with animation
     */
    hide() {
        if (!this.loader) return;

        const elapsed = Date.now() - this.startTime;
        const remaining = Math.max(0, this.minDisplayTime - elapsed);

        setTimeout(() => {
            this.loader.classList.add('hidden');
            
            // Remove from DOM after animation
            setTimeout(() => {
                this.loader.remove();
            }, 500);
        }, remaining);
    },

    /**
     * Show loader (for page transitions)
     */
    show() {
        if (this.loader) {
            this.loader.classList.remove('hidden');
        }
    }
};

// Initialize immediately
Loader.init();

// Export for use in other modules
window.Loader = Loader;