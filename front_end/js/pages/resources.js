/* ============================================
   RESOURCES PAGE - Country Finder
   ============================================ */

const CountryFinder = {
    // Country data with real resources
    countries: {
        'ghana': {
            name: 'Ghana',
            flag: '🇬🇭',
            coordinates: { lat: 5.6037, lng: -0.1870 },
            resources: [
                { type: 'Hospital', name: 'Korle Bu Teaching Hospital - Dermatology', address: 'Accra, Ghana', phone: '+233 302 665401', website: 'https://kfrh.gov.gh/' },
                { type: 'Hospital', name: 'Komfo Anokye Teaching Hospital', address: 'Kumasi, Ghana', phone: '+233 322 022301', website: 'https://kathhsp.gov.gh/' },
                { type: 'Organization', name: 'Ghana Medical Association', address: 'Accra, Ghana', website: 'https://ghanamedassoc.org/' }
            ]
        },
        'nigeria': {
            name: 'Nigeria',
            flag: '🇳🇬',
            coordinates: { lat: 9.0820, lng: 8.6753 },
            resources: [
                { type: 'Hospital', name: 'Lagos University Teaching Hospital', address: 'Lagos, Nigeria', phone: '+234 1 7743745', website: 'https://luth.gov.ng/' },
                { type: 'Hospital', name: 'University College Hospital Ibadan', address: 'Ibadan, Nigeria', phone: '+234 2 2411768', website: 'https://uch-ibadan.org.ng/' },
                { type: 'Organization', name: 'Nigerian Association of Dermatologists', address: 'Lagos, Nigeria', website: 'https://nadnigeria.org/' }
            ]
        },
        'south-africa': {
            name: 'South Africa',
            flag: '🇿🇦',
            coordinates: { lat: -30.5595, lng: 22.9375 },
            resources: [
                { type: 'Hospital', name: 'Groote Schuur Hospital - Dermatology', address: 'Cape Town, South Africa', phone: '+27 21 404 9111', website: 'https://www.westerncape.gov.za/facility/groote-schuur-hospital' },
                { type: 'Hospital', name: 'Chris Hani Baragwanath Hospital', address: 'Johannesburg, South Africa', phone: '+27 11 933 8000', website: '' },
                { type: 'Organization', name: 'Dermatological Society of South Africa', address: 'South Africa', website: 'https://www.derma.co.za/' }
            ]
        },
        'kenya': {
            name: 'Kenya',
            flag: '🇰🇪',
            coordinates: { lat: -1.2921, lng: 36.8219 },
            resources: [
                { type: 'Hospital', name: 'Kenyatta National Hospital - Dermatology', address: 'Nairobi, Kenya', phone: '+254 20 2726300', website: 'https://knh.or.ke/' },
                { type: 'Hospital', name: 'Aga Khan University Hospital', address: 'Nairobi, Kenya', phone: '+254 20 3662000', website: 'https://hospitals.aku.edu/nairobi/' },
                { type: 'Organization', name: 'Kenya Dermatology Society', address: 'Nairobi, Kenya', website: '' }
            ]
        },
        'usa': {
            name: 'United States',
            flag: '🇺🇸',
            coordinates: { lat: 37.0902, lng: -95.7129 },
            resources: [
                { type: 'Organization', name: 'Vitiligo Research Foundation', address: 'New York, USA', website: 'https://vrfroundation.org/' },
                { type: 'Hospital', name: 'Massachusetts General Hospital - Dermatology', address: 'Boston, MA', phone: '+1 617-726-2000', website: 'https://www.massgeneral.org/dermatology' },
                { type: 'Hospital', name: 'NYU Langone Dermatology', address: 'New York, NY', phone: '+1 212-263-5300', website: 'https://nyulangone.org/locations/dermatology' },
                { type: 'Organization', name: 'American Academy of Dermatology', address: 'USA', website: 'https://www.aad.org/public/diseases/a-z/vitiligo-overview' },
                { type: 'Support', name: 'Vitiligo Support International', address: 'USA', website: 'https://vitiligosupport.org/' }
            ]
        },
        'uk': {
            name: 'United Kingdom',
            flag: '🇬🇧',
            coordinates: { lat: 55.3781, lng: -3.4360 },
            resources: [
                { type: 'Organization', name: 'The Vitiligo Society', address: 'London, UK', phone: '+44 800 018 2631', website: 'https://www.vitiligosociety.org/' },
                { type: 'Hospital', name: "St John's Institute of Dermatology", address: 'London, UK', phone: '+44 20 7188 7188', website: 'https://www.guysandstthomas.nhs.uk/our-services/dermatology' },
                { type: 'Resource', name: 'NHS Vitiligo Information', address: 'UK', website: 'https://www.nhs.uk/conditions/vitiligo/' },
                { type: 'Hospital', name: 'Birmingham Skin Centre', address: 'Birmingham, UK', website: 'https://www.uhb.nhs.uk/birmingham-skin-centre.htm' }
            ]
        },
        'canada': {
            name: 'Canada',
            flag: '🇨🇦',
            coordinates: { lat: 56.1304, lng: -106.3468 },
            resources: [
                { type: 'Organization', name: 'Canadian Dermatology Association', address: 'Ottawa, Canada', website: 'https://dermatology.ca/patients-public/skin/vitiligo/' },
                { type: 'Hospital', name: 'Toronto Western Hospital - Dermatology', address: 'Toronto, ON', phone: '+1 416-603-5800', website: 'https://www.uhn.ca/TorontoWestern' },
                { type: 'Hospital', name: 'McGill University Health Centre', address: 'Montreal, QC', website: 'https://muhc.ca/' }
            ]
        },
        'australia': {
            name: 'Australia',
            flag: '🇦🇺',
            coordinates: { lat: -25.2744, lng: 133.7751 },
            resources: [
                { type: 'Organization', name: 'Australasian College of Dermatologists', address: 'Sydney, Australia', website: 'https://www.dermcoll.edu.au/' },
                { type: 'Hospital', name: 'Royal Prince Alfred Hospital - Dermatology', address: 'Sydney, NSW', phone: '+61 2 9515 6111', website: 'https://www.slhd.nsw.gov.au/rpa/' },
                { type: 'Hospital', name: 'Royal Melbourne Hospital - Dermatology', address: 'Melbourne, VIC', website: 'https://www.thermh.org.au/' }
            ]
        },
        'india': {
            name: 'India',
            flag: '🇮🇳',
            coordinates: { lat: 20.5937, lng: 78.9629 },
            resources: [
                { type: 'Hospital', name: 'AIIMS Delhi - Dermatology', address: 'New Delhi, India', phone: '+91 11 2658 8500', website: 'https://www.aiims.edu/' },
                { type: 'Hospital', name: 'Safdarjung Hospital - Dermatology', address: 'New Delhi, India', phone: '+91 11 2616 5060', website: '' },
                { type: 'Hospital', name: 'KEM Hospital - Dermatology', address: 'Mumbai, India', website: 'https://www.kem.edu/' },
                { type: 'Organization', name: 'Indian Association of Dermatologists', address: 'India', website: 'https://www.iadvl.org/' }
            ]
        },
        'germany': {
            name: 'Germany',
            flag: '🇩🇪',
            coordinates: { lat: 51.1657, lng: 10.4515 },
            resources: [
                { type: 'Organization', name: 'Deutscher Vitiligo Verein', address: 'Germany', website: 'https://www.vitiligo-verein.de/' },
                { type: 'Hospital', name: 'Charité Berlin - Dermatology', address: 'Berlin, Germany', website: 'https://dermatologie.charite.de/' },
                { type: 'Hospital', name: 'University Hospital Munich - Dermatology', address: 'Munich, Germany', website: 'https://www.lmu-klinikum.de/' }
            ]
        },
        'france': {
            name: 'France',
            flag: '🇫🇷',
            coordinates: { lat: 46.2276, lng: 2.2137 },
            resources: [
                { type: 'Organization', name: 'Association Française du Vitiligo', address: 'France', website: 'https://www.afvitiligo.com/' },
                { type: 'Hospital', name: 'Hôpital Saint-Louis - Dermatology', address: 'Paris, France', website: 'https://hopital-saintlouis.aphp.fr/' },
                { type: 'Hospital', name: 'CHU Bordeaux - Dermatology', address: 'Bordeaux, France', website: 'https://www.chu-bordeaux.fr/' }
            ]
        },
        'brazil': {
            name: 'Brazil',
            flag: '🇧🇷',
            coordinates: { lat: -14.2350, lng: -51.9253 },
            resources: [
                { type: 'Organization', name: 'Sociedade Brasileira de Dermatologia', address: 'Brazil', website: 'https://www.sbd.org.br/' },
                { type: 'Hospital', name: 'Hospital das Clínicas - Dermatology', address: 'São Paulo, Brazil', website: 'https://www.hc.fm.usp.br/' },
                { type: 'Hospital', name: 'Santa Casa de São Paulo', address: 'São Paulo, Brazil', website: 'https://www.santacasasp.org.br/' }
            ]
        }
    },

    init() {
        this.countrySelect = document.getElementById('country-select');
        this.resultsContainer = document.getElementById('country-results');
        this.mapContainer = document.getElementById('country-map');
        
        if (this.countrySelect) {
            this.countrySelect.addEventListener('change', (e) => this.handleCountryChange(e.target.value));
        }
    },

    handleCountryChange(countryCode) {
        if (!countryCode) {
            this.resultsContainer.innerHTML = '';
            this.mapContainer.innerHTML = '';
            return;
        }

        const country = this.countries[countryCode];
        if (!country) return;

        this.renderResults(country);
        this.renderMap(country);
    },

    renderResults(country) {
        const resourcesByType = {};
        country.resources.forEach(resource => {
            if (!resourcesByType[resource.type]) {
                resourcesByType[resource.type] = [];
            }
            resourcesByType[resource.type].push(resource);
        });

        let html = `
            <div class="country-results-header">
                <span class="country-flag">${country.flag}</span>
                <h3>Resources in ${country.name}</h3>
            </div>
            <div class="country-resources">
        `;

        for (const [type, resources] of Object.entries(resourcesByType)) {
            html += `
                <div class="resource-category">
                    <h4>${this.getTypeIcon(type)} ${type}s</h4>
                    <div class="resource-list">
            `;

            resources.forEach(resource => {
                html += `
                    <div class="resource-item">
                        <div class="resource-info">
                            <h5>${resource.name}</h5>
                            ${resource.address ? `<p class="resource-address"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg> ${resource.address}</p>` : ''}
                            ${resource.phone ? `<p class="resource-phone"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> ${resource.phone}</p>` : ''}
                        </div>
                        ${resource.website ? `<a href="${resource.website}" target="_blank" rel="noopener noreferrer" class="resource-link">Visit <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a>` : ''}
                    </div>
                `;
            });

            html += `
                    </div>
                </div>
            `;
        }

        html += '</div>';
        this.resultsContainer.innerHTML = html;
    },

    renderMap(country) {
        const { lat, lng } = country.coordinates;
        const mapHtml = `
            <div class="map-wrapper">
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d5000000!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2s!4v1700000000000"
                    width="100%" 
                    height="300" 
                    style="border:0; border-radius: var(--radius-xl);" 
                    allowfullscreen="" 
                    loading="lazy" 
                    referrerpolicy="no-referrer-when-downgrade"
                    title="Map of ${country.name}">
                </iframe>
            </div>
        `;
        this.mapContainer.innerHTML = mapHtml;
    },

    getTypeIcon(type) {
        const icons = {
            'Hospital': '🏥',
            'Organization': '🏛️',
            'Support': '💜',
            'Resource': '📚'
        };
        return icons[type] || '📍';
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    CountryFinder.init();
});