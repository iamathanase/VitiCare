/* ============================================
   ANIMATIONS COMPONENT - VITICARE
   Scroll animations and reveal effects
   ============================================ */

const Animations = {
    observer: null,
    revealElements: [],

    /**
     * Initialize animations
     */
    init() {
        // Check for reduced motion preference
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.showAllElements();
            return;
        }

        this.setupIntersectionObserver();
        this.observeElements();
        this.initCounterAnimations();
        this.initParallax();
    },

    /**
     * Setup Intersection Observer for reveal animations
     */
    setupIntersectionObserver() {
        const options = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    
                    // Unobserve after animation
                    if (!entry.target.dataset.repeat) {
                        this.observer.unobserve(entry.target);
                    }
                } else if (entry.target.dataset.repeat) {
                    entry.target.classList.remove('active');
                }
            });
        }, options);
    },

    /**
     * Observe elements with reveal classes
     */
    observeElements() {
        const selectors = [
            '.reveal',
            '.reveal-left',
            '.reveal-right',
            '.reveal-scale',
            '.feature-card',
            '.testimonial',
            '.mini-stat',
            '.stat-item'
        ];

        selectors.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => {
                if (!el.classList.contains('reveal') && 
                    !el.classList.contains('reveal-left') && 
                    !el.classList.contains('reveal-right') && 
                    !el.classList.contains('reveal-scale')) {
                    el.classList.add('reveal');
                }
                this.observer.observe(el);
            });
        });
    },

    /**
     * Show all elements immediately (for reduced motion)
     */
    showAllElements() {
        document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
            el.classList.add('active');
        });
    },

    /**
     * Initialize counter animations for statistics
     */
    initCounterAnimations() {
        const counters = document.querySelectorAll('[data-count]');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    },

    /**
     * Animate counter from 0 to target value
     * @param {HTMLElement} element - Counter element
     */
    animateCounter(element) {
        const target = parseInt(element.dataset.count, 10);
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();

        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (ease-out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * easeOut);
            
            element.querySelector('.stat-number').textContent = Utils.formatNumber(current) + 'M+';
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };

        requestAnimationFrame(updateCounter);
    },

    /**
     * Initialize parallax effects
     */
    initParallax() {
        const parallaxElements = document.querySelectorAll('.parallax');
        
        if (parallaxElements.length === 0) return;

        window.addEventListener('scroll', Utils.throttle(() => {
            const scrollY = window.pageYOffset;
            
            parallaxElements.forEach(el => {
                const speed = el.dataset.speed || 0.5;
                const yPos = -(scrollY * speed);
                el.style.transform = `translate3d(0, ${yPos}px, 0)`;
            });
        }, 16));
    },

    /**
     * Trigger animation on element
     * @param {HTMLElement} element - Element to animate
     * @param {string} animationClass - Animation class to add
     */
    animate(element, animationClass) {
        element.classList.add(animationClass);
        
        element.addEventListener('animationend', () => {
            element.classList.remove(animationClass);
        }, { once: true });
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Animations.init();
});

// Export for use in other modules
window.Animations = Animations;