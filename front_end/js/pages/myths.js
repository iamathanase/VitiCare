/* ============================================
   MYTHS VS FACTS PAGE - VITICARE
   Interactive flip cards
   ============================================ */

const MythsPage = {
    mythsData: [
        {
            myth: "Vitiligo is contagious",
            fact: "Cannot spread through any contact",
            emoji: "🤝"
        },
        {
            myth: "Caused by poor hygiene",
            fact: "An autoimmune condition, not lifestyle",
            emoji: "✨"
        },
        {
            myth: "Only affects dark skin",
            fact: "Occurs in all ethnicities equally",
            emoji: "🌍"
        },
        {
            myth: "It's a form of cancer",
            fact: "Not cancer, not life-threatening",
            emoji: "💚"
        },
        {
            myth: "Certain foods cause it",
            fact: "No food causes or cures vitiligo",
            emoji: "🍎"
        },
        {
            myth: "Means weak immune system",
            fact: "Actually an overactive immune response",
            emoji: "🛡️"
        },
        {
            myth: "Special diets cure vitiligo",
            fact: "No diet cures vitiligo. Nutrition supports general health only",
            emoji: "🥗"
        },
        {
            myth: "All skin products are safe",
            fact: "Many products are unverified. Medical guidance is recommended",
            emoji: "🧴"
        },
        {
            myth: "Vitiligo is a punishment",
            fact: "A natural condition with no moral cause",
            emoji: "💜"
        },
        {
            myth: "It can be hidden forever",
            fact: "Embracing your skin is a valid and healthy choice",
            emoji: "🌟"
        },
        {
            myth: "Vitiligo always spreads",
            fact: "Progression varies greatly between individuals",
            emoji: "📊"
        },
        {
            myth: "Children can't have vitiligo",
            fact: "Can appear at any age, including childhood",
            emoji: "👶"
        }
    ],

    init() {
        this.renderCards();
        this.bindEvents();
    },

    renderCards() {
        const grid = document.getElementById('myths-grid');
        if (!grid) return;

        grid.innerHTML = this.mythsData.map((item, index) => `
            <div class="myth-card reveal" data-index="${index}" tabindex="0" role="button" aria-label="Flip card to reveal fact">
                <div class="myth-card-inner">
                    <div class="myth-card-front">
                        <span class="myth-emoji">${item.emoji}</span>
                        <svg class="myth-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                        <p class="myth-text">${item.myth}</p>
                        <span class="myth-hint">Tap for truth</span>
                    </div>
                    <div class="myth-card-back">
                        <svg class="myth-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        <p class="myth-text">${item.fact}</p>
                    </div>
                </div>
            </div>
        `).join('');
    },

    bindEvents() {
        const cards = document.querySelectorAll('.myth-card');
        
        cards.forEach(card => {
            // Click event
            card.addEventListener('click', () => {
                this.toggleCard(card);
            });

            // Keyboard event
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.toggleCard(card);
                }
            });
        });
    },

    toggleCard(card) {
        card.classList.toggle('flipped');
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    MythsPage.init();
});