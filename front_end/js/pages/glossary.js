/* ============================================
   GLOSSARY PAGE - VITICARE
   Search and filter functionality
   ============================================ */

const GlossaryPage = {
    init() {
        this.searchInput = document.getElementById('glossary-search');
        this.glossaryList = document.getElementById('glossary-list');
        this.alphaButtons = document.querySelectorAll('.alpha-btn');
        this.items = document.querySelectorAll('.glossary-item');
        
        this.bindEvents();
    },

    bindEvents() {
        // Search functionality
        this.searchInput?.addEventListener('input', (e) => {
            this.filterBySearch(e.target.value);
        });

        // Alphabet filter
        this.alphaButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.filterByLetter(btn.dataset.letter);
                this.setActiveButton(btn);
            });
        });
    },

    filterBySearch(query) {
        const searchTerm = query.toLowerCase().trim();
        
        // Reset alphabet buttons
        this.alphaButtons.forEach(btn => btn.classList.remove('active'));
        document.querySelector('[data-letter="all"]')?.classList.add('active');

        this.items.forEach(item => {
            const term = item.querySelector('h3').textContent.toLowerCase();
            const definition = item.querySelector('p').textContent.toLowerCase();
            
            if (term.includes(searchTerm) || definition.includes(searchTerm)) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });

        this.checkNoResults();
    },

    filterByLetter(letter) {
        // Clear search
        this.searchInput.value = '';

        this.items.forEach(item => {
            if (letter === 'all') {
                item.classList.remove('hidden');
            } else {
                const itemLetter = item.dataset.letter;
                if (itemLetter === letter) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            }
        });

        this.checkNoResults();
    },

    setActiveButton(activeBtn) {
        this.alphaButtons.forEach(btn => btn.classList.remove('active'));
        activeBtn.classList.add('active');
    },

    checkNoResults() {
        const visibleItems = document.querySelectorAll('.glossary-item:not(.hidden)');
        let noResultsEl = document.querySelector('.no-results');

        if (visibleItems.length === 0) {
            if (!noResultsEl) {
                noResultsEl = document.createElement('div');
                noResultsEl.className = 'no-results';
                noResultsEl.innerHTML = `
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <p>No terms found. Try a different search.</p>
                `;
                this.glossaryList.appendChild(noResultsEl);
            }
            noResultsEl.style.display = 'block';
        } else if (noResultsEl) {
            noResultsEl.style.display = 'none';
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    GlossaryPage.init();
});