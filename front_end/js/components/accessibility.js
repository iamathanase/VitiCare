/* ============================================
   ACCESSIBILITY FEATURES - VITICARE
   Text-to-speech, high contrast, font size
   ============================================ */

const Accessibility = {
    settings: {
        highContrast: false,
        fontSize: 100,
        reducedMotion: false
    },

    init() {
        this.loadSettings();
        this.createPanel();
        this.applySettings();
        this.bindEvents();
    },

    loadSettings() {
        const saved = localStorage.getItem('a11y-settings');
        if (saved) {
            this.settings = { ...this.settings, ...JSON.parse(saved) };
        }
        
        // Check system preference for reduced motion
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.settings.reducedMotion = true;
        }
    },

    saveSettings() {
        localStorage.setItem('a11y-settings', JSON.stringify(this.settings));
    },

    createPanel() {
        const panel = document.createElement('div');
        panel.className = 'a11y-panel';
        panel.innerHTML = `
            <button class="a11y-panel-trigger" aria-label="Accessibility options" aria-expanded="false">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <circle cx="12" cy="8" r="2"></circle>
                    <path d="M12 10v8"></path>
                    <path d="M8 14l4-2 4 2"></path>
                </svg>
            </button>
            <div class="a11y-panel-content">
                <div class="a11y-panel-header">
                    <h3>Accessibility</h3>
                    <button class="a11y-panel-close" aria-label="Close accessibility panel">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
                
                <div class="a11y-option">
                    <span class="a11y-option-label">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="5"></circle>
                            <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"></path>
                        </svg>
                        High Contrast
                    </span>
                    <label class="toggle-switch">
                        <input type="checkbox" id="contrast-toggle" ${this.settings.highContrast ? 'checked' : ''}>
                        <span class="toggle-slider"></span>
                    </label>
                </div>
                
                <div class="a11y-option">
                    <span class="a11y-option-label">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M4 7V4h16v3"></path>
                            <path d="M9 20h6"></path>
                            <path d="M12 4v16"></path>
                        </svg>
                        Font Size
                    </span>
                    <div class="font-size-controls">
                        <button class="font-size-btn" data-action="decrease" aria-label="Decrease font size">A-</button>
                        <span class="font-size-current">${this.settings.fontSize}%</span>
                        <button class="font-size-btn" data-action="increase" aria-label="Increase font size">A+</button>
                    </div>
                </div>
                
                <div class="a11y-option">
                    <span class="a11y-option-label">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="2" y="6" width="20" height="12" rx="2"></rect>
                            <path d="M12 12h.01"></path>
                        </svg>
                        Reduce Motion
                    </span>
                    <label class="toggle-switch">
                        <input type="checkbox" id="motion-toggle" ${this.settings.reducedMotion ? 'checked' : ''}>
                        <span class="toggle-slider"></span>
                    </label>
                </div>
            </div>
        `;

        document.body.appendChild(panel);
        this.panel = panel;
    },

    bindEvents() {
        const trigger = this.panel.querySelector('.a11y-panel-trigger');
        const closeBtn = this.panel.querySelector('.a11y-panel-close');
        const contrastToggle = this.panel.querySelector('#contrast-toggle');
        const motionToggle = this.panel.querySelector('#motion-toggle');
        const fontBtns = this.panel.querySelectorAll('.font-size-btn');

        trigger.addEventListener('click', () => this.togglePanel());
        closeBtn.addEventListener('click', () => this.closePanel());
        
        contrastToggle.addEventListener('change', (e) => {
            this.settings.highContrast = e.target.checked;
            this.applySettings();
            this.saveSettings();
        });

        motionToggle.addEventListener('change', (e) => {
            this.settings.reducedMotion = e.target.checked;
            this.applySettings();
            this.saveSettings();
        });

        fontBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.action;
                if (action === 'increase' && this.settings.fontSize < 150) {
                    this.settings.fontSize += 10;
                } else if (action === 'decrease' && this.settings.fontSize > 80) {
                    this.settings.fontSize -= 10;
                }
                this.updateFontSizeDisplay();
                this.applySettings();
                this.saveSettings();
            });
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!this.panel.contains(e.target)) {
                this.closePanel();
            }
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closePanel();
            }
        });
    },

    togglePanel() {
        this.panel.classList.toggle('active');
        const trigger = this.panel.querySelector('.a11y-panel-trigger');
        trigger.setAttribute('aria-expanded', this.panel.classList.contains('active'));
    },

    closePanel() {
        this.panel.classList.remove('active');
        this.panel.querySelector('.a11y-panel-trigger').setAttribute('aria-expanded', 'false');
    },

    updateFontSizeDisplay() {
        const display = this.panel.querySelector('.font-size-current');
        if (display) {
            display.textContent = `${this.settings.fontSize}%`;
        }
    },

    applySettings() {
        // High contrast
        if (this.settings.highContrast) {
            document.documentElement.setAttribute('data-contrast', 'high');
        } else {
            document.documentElement.removeAttribute('data-contrast');
        }

        // Font size
        document.documentElement.style.fontSize = `${this.settings.fontSize}%`;

        // Reduced motion
        if (this.settings.reducedMotion) {
            document.documentElement.classList.add('reduce-motion');
        } else {
            document.documentElement.classList.remove('reduce-motion');
        }
    }
};

// Text-to-Speech functionality
const TextToSpeech = {
    speaking: false,
    utterance: null,

    init() {
        if (!('speechSynthesis' in window)) {
            console.log('Text-to-speech not supported');
            return;
        }
        this.addReadButtons();
    },

    addReadButtons() {
        // Add TTS button to main content sections
        const mainContent = document.querySelector('main');
        if (!mainContent) return;

        const sections = mainContent.querySelectorAll('section');
        sections.forEach(section => {
            // Skip sections that already have TTS or are too short
            if (section.querySelector('.tts-btn') || section.textContent.trim().length < 100) return;
            
            const textContent = section.querySelector('.section-text, .content-text, p');
            if (textContent) {
                const btn = document.createElement('button');
                btn.className = 'tts-btn';
                btn.innerHTML = `
                    <svg class="play-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                    <svg class="pause-icon" style="display:none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="6" y="4" width="4" height="16"></rect>
                        <rect x="14" y="4" width="4" height="16"></rect>
                    </svg>
                    <span>Listen</span>
                `;
                btn.setAttribute('aria-label', 'Read this section aloud');
                btn.addEventListener('click', () => this.toggleSpeech(section, btn));
                
                // Insert at beginning of section content
                const firstChild = section.querySelector('.container, .section-content');
                if (firstChild) {
                    firstChild.insertBefore(btn, firstChild.firstChild);
                }
            }
        });
    },

    toggleSpeech(section, btn) {
        if (this.speaking) {
            this.stop();
            this.updateButton(btn, false);
        } else {
            const text = this.extractText(section);
            this.speak(text, btn);
        }
    },

    extractText(element) {
        // Get readable text content, excluding buttons and navigation
        const clone = element.cloneNode(true);
        clone.querySelectorAll('button, nav, .tts-btn, script, style').forEach(el => el.remove());
        return clone.textContent.replace(/\s+/g, ' ').trim();
    },

    speak(text, btn) {
        if (!text) return;

        this.utterance = new SpeechSynthesisUtterance(text);
        this.utterance.rate = 0.9;
        this.utterance.pitch = 1;
        
        // Try to use a natural voice
        const voices = speechSynthesis.getVoices();
        const preferredVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Natural')) 
            || voices.find(v => v.lang.startsWith('en'));
        if (preferredVoice) {
            this.utterance.voice = preferredVoice;
        }

        this.utterance.onend = () => {
            this.speaking = false;
            this.updateButton(btn, false);
        };

        this.utterance.onerror = () => {
            this.speaking = false;
            this.updateButton(btn, false);
        };

        speechSynthesis.speak(this.utterance);
        this.speaking = true;
        this.updateButton(btn, true);
    },

    stop() {
        speechSynthesis.cancel();
        this.speaking = false;
    },

    updateButton(btn, isPlaying) {
        const playIcon = btn.querySelector('.play-icon');
        const pauseIcon = btn.querySelector('.pause-icon');
        const label = btn.querySelector('span');
        
        if (isPlaying) {
            btn.classList.add('playing');
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'block';
            label.textContent = 'Stop';
        } else {
            btn.classList.remove('playing');
            playIcon.style.display = 'block';
            pauseIcon.style.display = 'none';
            label.textContent = 'Listen';
        }
    }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    Accessibility.init();
    TextToSpeech.init();
});
