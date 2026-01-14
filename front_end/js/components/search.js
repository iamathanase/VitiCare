/* ============================================
   GLOBAL SEARCH - VITICARE
   Site-wide search functionality
   ============================================ */

const GlobalSearch = {
    searchData: [
        // About Vitiligo
        { title: "What is Vitiligo?", url: "about-vitiligo.html", category: "Learn", keywords: "vitiligo definition melanocytes pigment skin condition autoimmune" },
        { title: "Types & Causes", url: "types-causes.html", category: "Learn", keywords: "segmental non-segmental generalized focal universal causes genetics autoimmune triggers" },
        { title: "Myths vs Facts", url: "myths-facts.html", category: "Learn", keywords: "myths facts contagious cure diet hygiene misconceptions truth" },
        
        // Wellness
        { title: "Wellness & Care", url: "wellness.html", category: "Wellness", keywords: "nutrition diet food skincare sun protection vitamins minerals health" },
        { title: "Sun Protection", url: "wellness.html#suncare", category: "Wellness", keywords: "sunscreen SPF UV protection sunburn skin care" },
        { title: "Nutrition Guide", url: "wellness.html#nutrition", category: "Wellness", keywords: "food diet vitamins minerals healthy eating antioxidants" },
        
        // Resources
        { title: "Support Resources", url: "resources.html", category: "Resources", keywords: "support help organizations community mental health" },
        { title: "Global Community", url: "resources.html#community", category: "Resources", keywords: "community social media instagram hashtags awareness" },
        { title: "Video Resources", url: "resources.html#videos", category: "Resources", keywords: "videos youtube educational learning watch" },
        
        // Tools
        { title: "Knowledge Quiz", url: "quiz.html", category: "Tools", keywords: "quiz test knowledge learn interactive game" },
        { title: "Medical Glossary", url: "glossary.html", category: "Tools", keywords: "glossary terms definitions medical vocabulary" },
        { title: "Events Calendar", url: "events.html", category: "Tools", keywords: "events calendar world vitiligo day meetups support groups" },
        
        // Community
        { title: "Global Stories", url: "stories.html", category: "Community", keywords: "stories testimonials experiences people community share" },
        { title: "Contact Us", url: "contact.html", category: "About", keywords: "contact email message reach out help" },
        
        // About
        { title: "About Us", url: "about.html", category: "About", keywords: "about mission team medical advisory board" },
        { title: "Privacy Policy", url: "privacy.html", category: "About", keywords: "privacy policy data protection cookies" }
    ],

    isOpen: false,

    init() {
        this.createSearchModal();
        this.bindEvents();
    },

    createSearchModal() {
        const modal = document.createElement('div');
        modal.id = 'search-modal';
        modal.className = 'search-modal';
        modal.innerHTML = `
            <div class="search-modal-backdrop"></div>
            <div class="search-modal-content">
                <div class="search-input-wrapper">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <input type="text" id="global-search-input" placeholder="Search VITICARE..." autocomplete="off">
                    <kbd>ESC</kbd>
                </div>
                <div class="search-results" id="search-results">
                    <div class="search-hint">
                        <p>Start typing to search...</p>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        // Add search trigger button to navbar
        this.addSearchButton();
    },

    addSearchButton() {
        const navActions = document.querySelector('.nav-actions');
        if (navActions) {
            const searchBtn = document.createElement('button');
            searchBtn.className = 'search-trigger';
            searchBtn.setAttribute('aria-label', 'Search');
            searchBtn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
            `;
            navActions.insertBefore(searchBtn, navActions.firstChild);
        }
    },

    bindEvents() {
        // Open search
        document.querySelector('.search-trigger')?.addEventListener('click', () => this.open());
        
        // Close on backdrop click
        document.querySelector('.search-modal-backdrop')?.addEventListener('click', () => this.close());
        
        // Search input
        document.getElementById('global-search-input')?.addEventListener('input', (e) => {
            this.search(e.target.value);
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + K to open
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.toggle();
            }
            // ESC to close
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });

        // Result click
        document.getElementById('search-results')?.addEventListener('click', (e) => {
            const result = e.target.closest('.search-result');
            if (result) {
                window.location.href = result.dataset.url;
            }
        });
    },

    open() {
        const modal = document.getElementById('search-modal');
        const input = document.getElementById('global-search-input');
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        this.isOpen = true;
        
        setTimeout(() => input?.focus(), 100);
    },

    close() {
        const modal = document.getElementById('search-modal');
        const input = document.getElementById('global-search-input');
        
        modal.classList.remove('active');
        document.body.style.overflow = '';
        this.isOpen = false;
        
        if (input) input.value = '';
        this.showHint();
    },

    toggle() {
        this.isOpen ? this.close() : this.open();
    },

    search(query) {
        const resultsContainer = document.getElementById('search-results');
        const searchTerm = query.toLowerCase().trim();

        if (!searchTerm) {
            this.showHint();
            return;
        }

        const results = this.searchData.filter(item => {
            return item.title.toLowerCase().includes(searchTerm) ||
                   item.keywords.toLowerCase().includes(searchTerm) ||
                   item.category.toLowerCase().includes(searchTerm);
        });

        if (results.length === 0) {
            resultsContainer.innerHTML = `
                <div class="search-no-results">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <p>No results found for "${query}"</p>
                    <span>Try different keywords</span>
                </div>
            `;
            return;
        }

        // Group by category
        const grouped = results.reduce((acc, item) => {
            if (!acc[item.category]) acc[item.category] = [];
            acc[item.category].push(item);
            return acc;
        }, {});

        let html = '';
        for (const [category, items] of Object.entries(grouped)) {
            html += `<div class="search-category"><span>${category}</span></div>`;
            items.forEach(item => {
                html += `
                    <div class="search-result" data-url="${item.url}">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                        </svg>
                        <span>${item.title}</span>
                        <svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </div>
                `;
            });
        }

        resultsContainer.innerHTML = html;
    },

    showHint() {
        const resultsContainer = document.getElementById('search-results');
        resultsContainer.innerHTML = `
            <div class="search-hint">
                <p>Start typing to search...</p>
                <div class="search-shortcuts">
                    <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
                    <span><kbd>Enter</kbd> Select</span>
                    <span><kbd>ESC</kbd> Close</span>
                </div>
            </div>
        `;
    }
};

document.addEventListener('DOMContentLoaded', () => {
    GlobalSearch.init();
});