/* ============================================
   THEME COMPONENT - VITICARE
   Dark/Light mode toggle
   ============================================ */

const Theme = {
    themeToggle: null,
    currentTheme: 'light',
    storageKey: 'theme-preference',

    /**
     * Initialize theme
     */
    init() {
        this.themeToggle = document.getElementById('theme-toggle');
        
        // Get saved theme or system preference
        this.currentTheme = this.getSavedTheme() || this.getSystemTheme();
        
        // Apply theme
        this.applyTheme(this.currentTheme);
        
        // Bind events
        this.bindEvents();
    },

    /**
     * Bind event listeners
     */
    bindEvents() {
        // Theme toggle button
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => {
                this.toggle();
            });
        }

        // Listen for system theme changes
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!this.getSavedTheme()) {
                this.applyTheme(e.matches ? 'dark' : 'light');
            }
        });
    },

    /**
     * Get saved theme from storage
     * @returns {string|null} Saved theme
     */
    getSavedTheme() {
        return Utils.storage.get(this.storageKey);
    },

    /**
     * Get system theme preference
     * @returns {string} System theme
     */
    getSystemTheme() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    },

    /**
     * Apply theme to document
     * @param {string} theme - Theme to apply
     */
    applyTheme(theme) {
        this.currentTheme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        
        // Update meta theme-color for mobile browsers
        const metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', theme === 'dark' ? '#1a1614' : '#faf9f7');
        }
    },

    /**
     * Toggle between light and dark theme
     */
    toggle() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(newTheme);
        Utils.storage.set(this.storageKey, newTheme);
        
        // Announce change for screen readers
        this.announceThemeChange(newTheme);
    },

    /**
     * Announce theme change for accessibility
     * @param {string} theme - New theme
     */
    announceThemeChange(theme) {
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = `Theme changed to ${theme} mode`;
        document.body.appendChild(announcement);
        
        setTimeout(() => {
            announcement.remove();
        }, 1000);
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Theme.init();
});

// Export for use in other modules
window.Theme = Theme;