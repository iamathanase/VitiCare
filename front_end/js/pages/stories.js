/* ============================================
   STORIES PAGE - VITICARE
   Story filtering and display
   ============================================ */

const StoriesPage = {
    stories: [
        {
            id: 1,
            name: "Amara O.",
            location: "Nigeria",
            region: "Africa",
            quote: "My vitiligo made me stand out—now I realize that's a gift.",
            image: "assets/images/portrait-woman-vitiligo.jpg"
        },
        {
            id: 2,
            name: "Marcus J.",
            location: "USA",
            region: "Americas",
            quote: "After 30 years, I've learned the most important relationship is with yourself.",
            image: "assets/images/portrait-man-vitiligo.jpg"
        },
        {
            id: 3,
            name: "Sofia A.",
            location: "Sweden",
            region: "Europe",
            quote: "When I stopped hiding, everything changed.",
            image: "assets/images/portrait-woman-vitiligo.jpg"
        },
        {
            id: 4,
            name: "Raj P.",
            location: "India",
            region: "Asia",
            quote: "Education is the cure for stigma.",
            image: "assets/images/portrait-man-vitiligo.jpg"
        },
        {
            id: 5,
            name: "Emma T.",
            location: "Australia",
            region: "Oceania",
            quote: "Social media helped me find my community.",
            image: "assets/images/child-vitiligo.jpg"
        },
        {
            id: 6,
            name: "Maria S.",
            location: "Brazil",
            region: "Americas",
            quote: "My daughter calls them mama's special spots.",
            image: "assets/images/portrait-woman-vitiligo.jpg"
        }
    ],

    currentFilter: 'All',

    init() {
        this.renderStories(this.stories);
        this.bindEvents();
    },

    renderStories(stories) {
        const grid = document.getElementById('stories-grid');
        if (!grid) return;

        if (stories.length === 0) {
            grid.innerHTML = `
                <div class="no-stories">
                    <p>No stories found for this region.</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = stories.map(story => `
            <article class="story-card reveal">
                <div class="story-card-image">
                    <img src="${story.image}" alt="${story.name}" loading="lazy">
                </div>
                <div class="story-card-content">
                    <svg class="story-quote-icon" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                    </svg>
                    <p class="story-quote">"${story.quote}"</p>
                    <div class="story-author">
                        <span class="story-author-name">${story.name}</span>
                        <span>•</span>
                        <span class="story-author-location">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            ${story.location}
                        </span>
                    </div>
                </div>
            </article>
        `).join('');

        // Re-initialize animations for new elements
        if (window.Animations) {
            Animations.observeElements();
        }
    },

    bindEvents() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const region = btn.dataset.region;
                this.filterStories(region);
                
                // Update active state
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    },

    filterStories(region) {
        this.currentFilter = region;
        
        const filtered = region === 'All' 
            ? this.stories 
            : this.stories.filter(story => story.region === region);
        
        this.renderStories(filtered);
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    StoriesPage.init();
});