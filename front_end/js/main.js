/* ============================================
   MAIN JAVASCRIPT - VITICARE
   Application initialization and global handlers
   ============================================ */

const App = {
    /**
     * Initialize application
     */
    init() {
        this.initBackToTop();
        this.initSmoothScroll();
        this.initLazyLoading();
        this.initAccessibility();
        this.initPerformanceOptimizations();
        
        console.log('🎨 VITICARE - Initialized');
    },

    /**
     * Initialize back to top button
     */
    initBackToTop() {
        const backToTop = document.getElementById('back-to-top');
        if (!backToTop) return;

        // Show/hide based on scroll position
        window.addEventListener('scroll', Utils.throttle(() => {
            const scrollY = window.scrollY || window.pageYOffset;
            backToTop.classList.toggle('visible', scrollY > 500);
        }, 100));

        // Scroll to top on click
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    },

    /**
     * Initialize smooth scroll for anchor links
     */
    initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const navbarHeight = document.getElementById('navbar')?.offsetHeight || 0;
                    Utils.scrollTo(target, navbarHeight + 20);
                }
            });
        });
    },

    /**
     * Initialize lazy loading for images
     */
    initLazyLoading() {
        // Native lazy loading is used via loading="lazy" attribute
        // This adds a fallback for older browsers
        if ('loading' in HTMLImageElement.prototype) {
            return; // Native lazy loading supported
        }

        // Fallback using Intersection Observer
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.removeAttribute('loading');
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px'
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    },

    /**
     * Initialize accessibility features
     */
    initAccessibility() {
        // Add keyboard navigation indicators
        document.body.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-nav');
            }
        });

        document.body.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-nav');
        });

        // Ensure focus is visible for keyboard users
        const style = document.createElement('style');
        style.textContent = `
            body:not(.keyboard-nav) *:focus {
                outline: none;
            }
            body.keyboard-nav *:focus {
                outline: 2px solid var(--primary);
                outline-offset: 2px;
            }
        `;
        document.head.appendChild(style);
    },

    /**
     * Initialize performance optimizations
     */
    initPerformanceOptimizations() {
        // Preload critical resources
        this.preloadCriticalResources();

        // Defer non-critical operations
        if ('requestIdleCallback' in window) {
            requestIdleCallback(() => {
                this.loadNonCriticalResources();
            });
        } else {
            setTimeout(() => {
                this.loadNonCriticalResources();
            }, 2000);
        }
    },

    /**
     * Preload critical resources
     */
    preloadCriticalResources() {
        // Preload hero image if on home page
        const heroImage = document.querySelector('.hero-image');
        if (heroImage && heroImage.src) {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = heroImage.src;
            document.head.appendChild(link);
        }
    },

    /**
     * Load non-critical resources
     */
    loadNonCriticalResources() {
        // Add any deferred loading here
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when page is not visible
        document.body.classList.add('page-hidden');
    } else {
        document.body.classList.remove('page-hidden');
    }
});

// Handle online/offline status
window.addEventListener('online', () => {
    Toast.success('You are back online');
});

window.addEventListener('offline', () => {
    Toast.warning('You are offline. Some features may not work.');
});

// Export for use in other modules
window.App = App;