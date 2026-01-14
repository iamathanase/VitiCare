/* ============================================
   PARTICLES COMPONENT - VITICARE
   Floating particle animation for hero section
   ============================================ */

const Particles = {
    container: null,
    particles: [],
    particleCount: 20,
    isAnimating: false,

    /**
     * Initialize particles
     */
    init() {
        this.container = document.getElementById('particles');
        
        if (!this.container) return;
        
        // Check for reduced motion preference
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        this.createParticles();
        this.isAnimating = true;
    },

    /**
     * Create particle elements
     */
    createParticles() {
        for (let i = 0; i < this.particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random properties
            const size = Math.random() * 8 + 4;
            const left = Math.random() * 100;
            const delay = Math.random() * 15;
            const duration = Math.random() * 10 + 10;
            const opacity = Math.random() * 0.3 + 0.1;
            
            particle.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                left: ${left}%;
                bottom: -20px;
                opacity: ${opacity};
                animation-delay: ${delay}s;
                animation-duration: ${duration}s;
            `;
            
            this.container.appendChild(particle);
            this.particles.push(particle);
        }
    },

    /**
     * Destroy particles
     */
    destroy() {
        this.isAnimating = false;
        this.particles.forEach(particle => particle.remove());
        this.particles = [];
    },

    /**
     * Pause animations
     */
    pause() {
        this.particles.forEach(particle => {
            particle.style.animationPlayState = 'paused';
        });
    },

    /**
     * Resume animations
     */
    resume() {
        this.particles.forEach(particle => {
            particle.style.animationPlayState = 'running';
        });
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Particles.init();
});

// Pause when page is not visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        Particles.pause();
    } else {
        Particles.resume();
    }
});

// Export for use in other modules
window.Particles = Particles;