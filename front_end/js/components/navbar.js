/* ============================================
   NAVBAR COMPONENT - VITICARE
   Navigation functionality
   ============================================ */

const Navbar = {
    navbar: null,
    mobileMenuBtn: null,
    mobileMenu: null,
    isScrolled: false,
    isMobileMenuOpen: false,

    /**
     * Initialize navbar
     */
    init() {
        this.navbar = document.getElementById('navbar');
        this.mobileMenuBtn = document.getElementById('mobile-menu-btn');
        this.mobileMenu = document.getElementById('mobile-menu');

        if (!this.navbar) return;

        this.bindEvents();
        this.checkScroll();
        this.setActiveLink();
    },

    /**
     * Bind event listeners
     */
    bindEvents() {
        // Scroll event for navbar background
        window.addEventListener('scroll', Utils.throttle(() => {
            this.checkScroll();
        }, 100));

        // Mobile menu toggle
        if (this.mobileMenuBtn) {
            this.mobileMenuBtn.addEventListener('click', () => {
                this.toggleMobileMenu();
            });
        }

        // Close mobile menu on link click
        const mobileLinks = this.mobileMenu?.querySelectorAll('a');
        mobileLinks?.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        });

        // Close mobile menu on outside click
        document.addEventListener('click', (e) => {
            if (this.isMobileMenuOpen && 
                !this.mobileMenu.contains(e.target) && 
                !this.mobileMenuBtn.contains(e.target)) {
                this.closeMobileMenu();
            }
        });

        // Close mobile menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isMobileMenuOpen) {
                this.closeMobileMenu();
            }
        });

        // Handle resize
        window.addEventListener('resize', Utils.debounce(() => {
            if (window.innerWidth >= 1024 && this.isMobileMenuOpen) {
                this.closeMobileMenu();
            }
        }, 200));
    },

    /**
     * Check scroll position and update navbar
     */
    checkScroll() {
        const scrollY = window.scrollY || window.pageYOffset;
        const shouldBeScrolled = scrollY > 20;

        if (shouldBeScrolled !== this.isScrolled) {
            this.isScrolled = shouldBeScrolled;
            this.navbar.classList.toggle('scrolled', shouldBeScrolled);
        }
    },

    /**
     * Toggle mobile menu
     */
    toggleMobileMenu() {
        this.isMobileMenuOpen = !this.isMobileMenuOpen;
        this.mobileMenuBtn.classList.toggle('active', this.isMobileMenuOpen);
        this.mobileMenu.classList.toggle('active', this.isMobileMenuOpen);
        this.mobileMenuBtn.setAttribute('aria-expanded', this.isMobileMenuOpen);
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = this.isMobileMenuOpen ? 'hidden' : '';
    },

    /**
     * Close mobile menu
     */
    closeMobileMenu() {
        this.isMobileMenuOpen = false;
        this.mobileMenuBtn.classList.remove('active');
        this.mobileMenu.classList.remove('active');
        this.mobileMenuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    },

    /**
     * Set active link based on current page
     */
    setActiveLink() {
        const currentPath = window.location.pathname;
        const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-links a');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            const isActive = currentPath.endsWith(href) || 
                           (href === 'index.html' && (currentPath === '/' || currentPath.endsWith('/')));
            
            link.classList.toggle('active', isActive);
        });
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Navbar.init();
});

// Export for use in other modules
window.Navbar = Navbar;