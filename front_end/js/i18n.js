/* ============================================
   INTERNATIONALIZATION (i18n) - VITICARE
   Multi-language support system with auto-translation
   ============================================ */

const I18n = {
    currentLang: 'en',
    supportedLangs: ['en', 'es', 'fr', 'pt', 'hi', 'ar'],
    
    // Text mapping: English text -> translation key
    textMap: {
        // Navigation
        'Home': 'nav.home',
        'What is Vitiligo': 'nav.about',
        'Types & Causes': 'nav.types',
        'Myths vs Facts': 'nav.myths',
        'Stories': 'nav.stories',
        'Resources': 'nav.resources',
        'Get Support': 'nav.support',
        
        // Hero & Buttons
        'Discover Vitiligo': 'hero.cta',
        'See Stories': 'hero.stories',
        'Learn More': 'common.learnMore',
        'Read More': 'common.readMore',
        'Read All Stories': 'common.readAllStories',
        'Share Your Story': 'common.shareStory',
        'Subscribe': 'common.subscribe',
        'Contact Us': 'common.contactUs',
        'Explore': 'common.explore',
        
        // Stats
        'People worldwide': 'stats.people',
        'Not contagious': 'stats.contagious',
        'Unique patterns': 'stats.patterns',
        
        // Section titles
        'Explore & Learn': 'sections.exploreLearn',
        'The Science': 'sections.science',
        'Global Stories': 'sections.globalStories',
        'Find Support': 'sections.findSupport',
        'Wellness & Care': 'sections.wellness',
        'Voices from around the world': 'sections.voices',
        'You are not alone': 'sections.notAlone',
        'Stay Connected': 'sections.stayConnected',
        
        // Footer
        'Learn': 'footer.learn',
        'Community': 'footer.community',
        'About': 'footer.about',
        'Our Team': 'footer.ourTeam',
        'Privacy Policy': 'footer.privacy',
        'Global Community': 'footer.globalCommunity',
        'Support Resources': 'footer.supportResources',
        
        // Common phrases
        'Scroll to explore': 'common.scrollExplore',
        'of population': 'common.ofPopulation',
        'not harmful': 'common.notHarmful',
        'ethnicities': 'common.ethnicities'
    },
    
    translations: {
        en: {
            'nav.home': 'Home',
            'nav.about': 'What is Vitiligo',
            'nav.types': 'Types & Causes',
            'nav.myths': 'Myths vs Facts',
            'nav.stories': 'Stories',
            'nav.resources': 'Resources',
            'nav.support': 'Get Support',
            'hero.cta': 'Discover Vitiligo',
            'hero.stories': 'See Stories',
            'stats.people': 'People worldwide',
            'stats.contagious': 'Not contagious',
            'stats.patterns': 'Unique patterns',
            'common.learnMore': 'Learn More',
            'common.readMore': 'Read More',
            'common.readAllStories': 'Read All Stories',
            'common.shareStory': 'Share Your Story',
            'common.subscribe': 'Subscribe',
            'common.contactUs': 'Contact Us',
            'common.explore': 'Explore',
            'common.scrollExplore': 'Scroll to explore',
            'common.ofPopulation': 'of population',
            'common.notHarmful': 'not harmful',
            'common.ethnicities': 'ethnicities',
            'sections.exploreLearn': 'Explore & Learn',
            'sections.science': 'The Science',
            'sections.globalStories': 'Global Stories',
            'sections.findSupport': 'Find Support',
            'sections.wellness': 'Wellness & Care',
            'sections.voices': 'Voices from around the world',
            'sections.notAlone': 'You are not alone',
            'sections.stayConnected': 'Stay Connected',
            'footer.learn': 'Learn',
            'footer.community': 'Community',
            'footer.about': 'About',
            'footer.ourTeam': 'Our Team',
            'footer.privacy': 'Privacy Policy',
            'footer.globalCommunity': 'Global Community',
            'footer.supportResources': 'Support Resources',
            'lang.en': 'English',
            'lang.es': 'Español',
            'lang.fr': 'Français',
            'lang.pt': 'Português',
            'lang.hi': 'हिन्दी',
            'lang.ar': 'العربية'
        },
        
        es: {
            'nav.home': 'Inicio',
            'nav.about': 'Qué es el Vitíligo',
            'nav.types': 'Tipos y Causas',
            'nav.myths': 'Mitos vs Hechos',
            'nav.stories': 'Historias',
            'nav.resources': 'Recursos',
            'nav.support': 'Obtener Apoyo',
            'hero.cta': 'Descubre el Vitíligo',
            'hero.stories': 'Ver Historias',
            'stats.people': 'Personas en el mundo',
            'stats.contagious': 'No contagioso',
            'stats.patterns': 'Patrones únicos',
            'common.learnMore': 'Saber Más',
            'common.readMore': 'Leer Más',
            'common.readAllStories': 'Leer Todas las Historias',
            'common.shareStory': 'Comparte Tu Historia',
            'common.subscribe': 'Suscribirse',
            'common.contactUs': 'Contáctanos',
            'common.explore': 'Explorar',
            'common.scrollExplore': 'Desplázate para explorar',
            'common.ofPopulation': 'de la población',
            'common.notHarmful': 'no dañino',
            'common.ethnicities': 'etnias',
            'sections.exploreLearn': 'Explora y Aprende',
            'sections.science': 'La Ciencia',
            'sections.globalStories': 'Historias Globales',
            'sections.findSupport': 'Encuentra Apoyo',
            'sections.wellness': 'Bienestar y Cuidado',
            'sections.voices': 'Voces de todo el mundo',
            'sections.notAlone': 'No estás solo',
            'sections.stayConnected': 'Mantente Conectado',
            'footer.learn': 'Aprender',
            'footer.community': 'Comunidad',
            'footer.about': 'Acerca de',
            'footer.ourTeam': 'Nuestro Equipo',
            'footer.privacy': 'Política de Privacidad',
            'footer.globalCommunity': 'Comunidad Global',
            'footer.supportResources': 'Recursos de Apoyo',
            'lang.en': 'English',
            'lang.es': 'Español',
            'lang.fr': 'Français',
            'lang.pt': 'Português',
            'lang.hi': 'हिन्दी',
            'lang.ar': 'العربية'
        },
        
        fr: {
            'nav.home': 'Accueil',
            'nav.about': "Qu'est-ce que le Vitiligo",
            'nav.types': 'Types et Causes',
            'nav.myths': 'Mythes vs Faits',
            'nav.stories': 'Témoignages',
            'nav.resources': 'Ressources',
            'nav.support': 'Obtenir du Soutien',
            'hero.cta': 'Découvrir le Vitiligo',
            'hero.stories': 'Voir les Témoignages',
            'stats.people': 'Personnes dans le monde',
            'stats.contagious': 'Non contagieux',
            'stats.patterns': 'Motifs uniques',
            'common.learnMore': 'En Savoir Plus',
            'common.readMore': 'Lire Plus',
            'common.readAllStories': 'Lire Tous les Témoignages',
            'common.shareStory': 'Partagez Votre Histoire',
            'common.subscribe': "S'abonner",
            'common.contactUs': 'Contactez-nous',
            'common.explore': 'Explorer',
            'common.scrollExplore': 'Faites défiler pour explorer',
            'common.ofPopulation': 'de la population',
            'common.notHarmful': 'non nocif',
            'common.ethnicities': 'ethnies',
            'sections.exploreLearn': 'Explorer et Apprendre',
            'sections.science': 'La Science',
            'sections.globalStories': 'Témoignages Mondiaux',
            'sections.findSupport': 'Trouver du Soutien',
            'sections.wellness': 'Bien-être et Soins',
            'sections.voices': 'Voix du monde entier',
            'sections.notAlone': "Vous n'êtes pas seul",
            'sections.stayConnected': 'Restez Connecté',
            'footer.learn': 'Apprendre',
            'footer.community': 'Communauté',
            'footer.about': 'À Propos',
            'footer.ourTeam': 'Notre Équipe',
            'footer.privacy': 'Politique de Confidentialité',
            'footer.globalCommunity': 'Communauté Mondiale',
            'footer.supportResources': 'Ressources de Soutien',
            'lang.en': 'English',
            'lang.es': 'Español',
            'lang.fr': 'Français',
            'lang.pt': 'Português',
            'lang.hi': 'हिन्दी',
            'lang.ar': 'العربية'
        },
        
        pt: {
            'nav.home': 'Início',
            'nav.about': 'O que é Vitiligo',
            'nav.types': 'Tipos e Causas',
            'nav.myths': 'Mitos vs Fatos',
            'nav.stories': 'Histórias',
            'nav.resources': 'Recursos',
            'nav.support': 'Obter Apoio',
            'hero.cta': 'Descobrir Vitiligo',
            'hero.stories': 'Ver Histórias',
            'stats.people': 'Pessoas no mundo',
            'stats.contagious': 'Não contagioso',
            'stats.patterns': 'Padrões únicos',
            'common.learnMore': 'Saiba Mais',
            'common.readMore': 'Leia Mais',
            'common.readAllStories': 'Ler Todas as Histórias',
            'common.shareStory': 'Compartilhe Sua História',
            'common.subscribe': 'Inscrever-se',
            'common.contactUs': 'Contate-nos',
            'common.explore': 'Explorar',
            'common.scrollExplore': 'Role para explorar',
            'common.ofPopulation': 'da população',
            'common.notHarmful': 'não prejudicial',
            'common.ethnicities': 'etnias',
            'sections.exploreLearn': 'Explore e Aprenda',
            'sections.science': 'A Ciência',
            'sections.globalStories': 'Histórias Globais',
            'sections.findSupport': 'Encontre Apoio',
            'sections.wellness': 'Bem-estar e Cuidados',
            'sections.voices': 'Vozes de todo o mundo',
            'sections.notAlone': 'Você não está sozinho',
            'sections.stayConnected': 'Fique Conectado',
            'footer.learn': 'Aprender',
            'footer.community': 'Comunidade',
            'footer.about': 'Sobre',
            'footer.ourTeam': 'Nossa Equipe',
            'footer.privacy': 'Política de Privacidade',
            'footer.globalCommunity': 'Comunidade Global',
            'footer.supportResources': 'Recursos de Apoio',
            'lang.en': 'English',
            'lang.es': 'Español',
            'lang.fr': 'Français',
            'lang.pt': 'Português',
            'lang.hi': 'हिन्दी',
            'lang.ar': 'العربية'
        },
        
        hi: {
            'nav.home': 'होम',
            'nav.about': 'विटिलिगो क्या है',
            'nav.types': 'प्रकार और कारण',
            'nav.myths': 'मिथक बनाम तथ्य',
            'nav.stories': 'कहानियाँ',
            'nav.resources': 'संसाधन',
            'nav.support': 'सहायता प्राप्त करें',
            'hero.cta': 'विटिलिगो जानें',
            'hero.stories': 'कहानियाँ देखें',
            'stats.people': 'दुनिया भर में लोग',
            'stats.contagious': 'संक्रामक नहीं',
            'stats.patterns': 'अद्वितीय पैटर्न',
            'common.learnMore': 'और जानें',
            'common.readMore': 'और पढ़ें',
            'common.readAllStories': 'सभी कहानियाँ पढ़ें',
            'common.shareStory': 'अपनी कहानी साझा करें',
            'common.subscribe': 'सदस्यता लें',
            'common.contactUs': 'संपर्क करें',
            'common.explore': 'खोजें',
            'common.scrollExplore': 'खोजने के लिए स्क्रॉल करें',
            'common.ofPopulation': 'आबादी का',
            'common.notHarmful': 'हानिकारक नहीं',
            'common.ethnicities': 'जातीयताएं',
            'sections.exploreLearn': 'खोजें और सीखें',
            'sections.science': 'विज्ञान',
            'sections.globalStories': 'वैश्विक कहानियाँ',
            'sections.findSupport': 'सहायता खोजें',
            'sections.wellness': 'कल्याण और देखभाल',
            'sections.voices': 'दुनिया भर से आवाज़ें',
            'sections.notAlone': 'आप अकेले नहीं हैं',
            'sections.stayConnected': 'जुड़े रहें',
            'footer.learn': 'सीखें',
            'footer.community': 'समुदाय',
            'footer.about': 'हमारे बारे में',
            'footer.ourTeam': 'हमारी टीम',
            'footer.privacy': 'गोपनीयता नीति',
            'footer.globalCommunity': 'वैश्विक समुदाय',
            'footer.supportResources': 'सहायता संसाधन',
            'lang.en': 'English',
            'lang.es': 'Español',
            'lang.fr': 'Français',
            'lang.pt': 'Português',
            'lang.hi': 'हिन्दी',
            'lang.ar': 'العربية'
        },
        
        ar: {
            'nav.home': 'الرئيسية',
            'nav.about': 'ما هو البهاق',
            'nav.types': 'الأنواع والأسباب',
            'nav.myths': 'الخرافات مقابل الحقائق',
            'nav.stories': 'القصص',
            'nav.resources': 'الموارد',
            'nav.support': 'احصل على الدعم',
            'hero.cta': 'اكتشف البهاق',
            'hero.stories': 'شاهد القصص',
            'stats.people': 'أشخاص حول العالم',
            'stats.contagious': 'غير معدي',
            'stats.patterns': 'أنماط فريدة',
            'common.learnMore': 'اعرف المزيد',
            'common.readMore': 'اقرأ المزيد',
            'common.readAllStories': 'اقرأ جميع القصص',
            'common.shareStory': 'شارك قصتك',
            'common.subscribe': 'اشترك',
            'common.contactUs': 'اتصل بنا',
            'common.explore': 'استكشف',
            'common.scrollExplore': 'مرر للاستكشاف',
            'common.ofPopulation': 'من السكان',
            'common.notHarmful': 'غير ضار',
            'common.ethnicities': 'الأعراق',
            'sections.exploreLearn': 'استكشف وتعلم',
            'sections.science': 'العلم',
            'sections.globalStories': 'قصص عالمية',
            'sections.findSupport': 'ابحث عن الدعم',
            'sections.wellness': 'العافية والرعاية',
            'sections.voices': 'أصوات من جميع أنحاء العالم',
            'sections.notAlone': 'أنت لست وحدك',
            'sections.stayConnected': 'ابق على اتصال',
            'footer.learn': 'تعلم',
            'footer.community': 'المجتمع',
            'footer.about': 'حول',
            'footer.ourTeam': 'فريقنا',
            'footer.privacy': 'سياسة الخصوصية',
            'footer.globalCommunity': 'المجتمع العالمي',
            'footer.supportResources': 'موارد الدعم',
            'lang.en': 'English',
            'lang.es': 'Español',
            'lang.fr': 'Français',
            'lang.pt': 'Português',
            'lang.hi': 'हिन्दी',
            'lang.ar': 'العربية'
        }
    },

    // Store original English text for elements
    originalTexts: new Map(),

    init() {
        const savedLang = localStorage.getItem('preferred-language');
        const browserLang = navigator.language.split('-')[0];
        
        this.currentLang = savedLang || (this.supportedLangs.includes(browserLang) ? browserLang : 'en');
        
        // Store original texts before any translation
        this.storeOriginalTexts();
        this.createLanguageSelector();
        this.applyTranslations();
        this.setDocumentDirection();
    },

    storeOriginalTexts() {
        // Store original text content for translatable elements
        const selectors = [
            '.nav-link',
            '.mobile-nav-links a',
            '.btn',
            '.stat-label',
            '.mini-stat-label',
            '.section-title',
            '.cta-title',
            '.feature-content h3',
            '.feature-link',
            '.footer-column h4',
            '.footer-column a',
            '.scroll-indicator span',
            'h2', 'h3'
        ];
        
        selectors.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => {
                const text = el.textContent.trim();
                if (text && !this.originalTexts.has(el)) {
                    this.originalTexts.set(el, text);
                }
            });
        });
    },

    createLanguageSelector() {
        const selector = document.createElement('div');
        selector.className = 'language-selector';
        selector.innerHTML = `
            <button class="lang-trigger" aria-label="Select language" aria-expanded="false">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
                <span class="current-lang">${this.currentLang.toUpperCase()}</span>
            </button>
            <div class="lang-dropdown">
                ${this.supportedLangs.map(lang => `
                    <button class="lang-option ${lang === this.currentLang ? 'active' : ''}" data-lang="${lang}">
                        ${this.translations[lang]['lang.' + lang]}
                    </button>
                `).join('')}
            </div>
        `;

        const navActions = document.querySelector('.nav-actions');
        const themeToggle = document.getElementById('theme-toggle');
        if (navActions && themeToggle) {
            navActions.insertBefore(selector, themeToggle.nextSibling);
        }

        const trigger = selector.querySelector('.lang-trigger');
        const dropdown = selector.querySelector('.lang-dropdown');
        
        trigger.addEventListener('click', () => {
            const isOpen = dropdown.classList.toggle('active');
            trigger.setAttribute('aria-expanded', isOpen);
        });

        selector.querySelectorAll('.lang-option').forEach(btn => {
            btn.addEventListener('click', () => {
                this.setLanguage(btn.dataset.lang);
                dropdown.classList.remove('active');
                trigger.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('click', (e) => {
            if (!selector.contains(e.target)) {
                dropdown.classList.remove('active');
                trigger.setAttribute('aria-expanded', 'false');
            }
        });
    },

    setLanguage(lang) {
        if (!this.supportedLangs.includes(lang)) return;
        
        this.currentLang = lang;
        localStorage.setItem('preferred-language', lang);
        
        document.querySelector('.current-lang').textContent = lang.toUpperCase();
        document.querySelectorAll('.lang-option').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
        
        this.applyTranslations();
        this.setDocumentDirection();
        
        // Dispatch event for other components
        window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
    },

    setDocumentDirection() {
        document.documentElement.dir = this.currentLang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = this.currentLang;
    },

    t(key) {
        return this.translations[this.currentLang]?.[key] || this.translations['en'][key] || key;
    },

    getTranslationKey(text) {
        return this.textMap[text] || null;
    },

    applyTranslations() {
        // Apply to elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            el.textContent = this.t(key);
        });

        // Apply to placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.dataset.i18nPlaceholder;
            el.placeholder = this.t(key);
        });

        // Auto-translate based on stored original text
        this.originalTexts.forEach((originalText, el) => {
            if (!document.body.contains(el)) return;
            
            const key = this.getTranslationKey(originalText);
            if (key) {
                const translation = this.t(key);
                // Only update text nodes, preserve child elements (like SVGs)
                this.updateTextContent(el, translation);
            }
        });

        // Direct element translation for navigation and common elements
        this.translateNavigation();
        this.translateButtons();
        this.translateFooter();
        this.translateHomePage();
    },

    translateNavigation() {
        // Desktop nav links
        document.querySelectorAll('.nav-links .nav-link').forEach(link => {
            const href = link.getAttribute('href');
            if (href === 'index.html') link.textContent = this.t('nav.home');
            else if (href === 'about-vitiligo.html') link.textContent = this.t('nav.about');
            else if (href === 'types-causes.html') link.textContent = this.t('nav.types');
            else if (href === 'myths-facts.html') link.textContent = this.t('nav.myths');
            else if (href === 'stories.html') link.textContent = this.t('nav.stories');
            else if (href === 'resources.html') link.textContent = this.t('nav.resources');
        });

        // Mobile nav links
        document.querySelectorAll('.mobile-nav-links a').forEach(link => {
            const href = link.getAttribute('href');
            if (href === 'index.html') link.textContent = this.t('nav.home');
            else if (href === 'about-vitiligo.html') link.textContent = this.t('nav.about');
            else if (href === 'types-causes.html') link.textContent = this.t('nav.types');
            else if (href === 'myths-facts.html') link.textContent = this.t('nav.myths');
            else if (href === 'stories.html') link.textContent = this.t('nav.stories');
            else if (href === 'resources.html') link.textContent = this.t('nav.resources');
        });
    },

    translateButtons() {
        // Get Support buttons
        document.querySelectorAll('.btn').forEach(btn => {
            const text = this.originalTexts.get(btn) || btn.textContent.trim();
            
            if (text.includes('Get Support') || text.includes('Obtener Apoyo') || text.includes('Soutien')) {
                this.updateTextContent(btn, this.t('nav.support'));
            }
            else if (text.includes('Discover Vitiligo') || text.includes('Descubre')) {
                this.updateTextContent(btn, this.t('hero.cta'));
            }
            else if (text.includes('See Stories') || text.includes('Ver Historias')) {
                this.updateTextContent(btn, this.t('hero.stories'));
            }
            else if (text.includes('Learn More') || text.includes('Saber Más')) {
                this.updateTextContent(btn, this.t('common.learnMore'));
            }
            else if (text.includes('Read All Stories')) {
                this.updateTextContent(btn, this.t('common.readAllStories'));
            }
            else if (text.includes('Share Your Story')) {
                this.updateTextContent(btn, this.t('common.shareStory'));
            }
            else if (text.includes('Subscribe')) {
                this.updateTextContent(btn, this.t('common.subscribe'));
            }
            else if (text.includes('Contact Us')) {
                this.updateTextContent(btn, this.t('common.contactUs'));
            }
        });
    },

    translateFooter() {
        // Footer column headers
        document.querySelectorAll('.footer-column h4').forEach(h4 => {
            const text = h4.textContent.trim();
            if (text === 'Learn' || this.isTranslationOf(text, 'footer.learn')) {
                h4.textContent = this.t('footer.learn');
            }
            else if (text === 'Community' || this.isTranslationOf(text, 'footer.community')) {
                h4.textContent = this.t('footer.community');
            }
            else if (text === 'About' || this.isTranslationOf(text, 'footer.about')) {
                h4.textContent = this.t('footer.about');
            }
        });

        // Footer links
        document.querySelectorAll('.footer-column a').forEach(link => {
            const href = link.getAttribute('href');
            if (href === 'about-vitiligo.html') link.textContent = this.t('nav.about');
            else if (href === 'types-causes.html') link.textContent = this.t('nav.types');
            else if (href === 'myths-facts.html') link.textContent = this.t('nav.myths');
            else if (href === 'wellness.html') link.textContent = this.t('sections.wellness');
            else if (href === 'stories.html') link.textContent = this.t('sections.globalStories');
            else if (href === 'resources.html') link.textContent = this.t('footer.supportResources');
            else if (href === 'resources.html#community') link.textContent = this.t('footer.globalCommunity');
            else if (href === 'about.html') link.textContent = this.t('footer.ourTeam');
            else if (href === 'contact.html') link.textContent = this.t('common.contactUs');
            else if (href === 'privacy.html') link.textContent = this.t('footer.privacy');
        });
    },

    isTranslationOf(text, key) {
        // Check if text matches any translation of the key
        return this.supportedLangs.some(lang => 
            this.translations[lang][key] === text
        );
    },

    translateHomePage() {
        // Stat labels
        document.querySelectorAll('.stat-label').forEach(label => {
            const text = label.textContent.trim();
            if (text.includes('People worldwide') || this.isTranslationOf(text, 'stats.people')) {
                label.textContent = this.t('stats.people');
            }
            else if (text.includes('Not contagious') || this.isTranslationOf(text, 'stats.contagious')) {
                label.textContent = this.t('stats.contagious');
            }
            else if (text.includes('Unique patterns') || this.isTranslationOf(text, 'stats.patterns')) {
                label.textContent = this.t('stats.patterns');
            }
        });

        // Mini stat labels
        document.querySelectorAll('.mini-stat-label').forEach(label => {
            const text = label.textContent.trim();
            if (text.includes('of population') || this.isTranslationOf(text, 'common.ofPopulation')) {
                label.textContent = this.t('common.ofPopulation');
            }
            else if (text.includes('not harmful') || this.isTranslationOf(text, 'common.notHarmful')) {
                label.textContent = this.t('common.notHarmful');
            }
            else if (text.includes('ethnicities') || this.isTranslationOf(text, 'common.ethnicities')) {
                label.textContent = this.t('common.ethnicities');
            }
        });

        // Section titles
        document.querySelectorAll('.section-title').forEach(title => {
            const text = title.textContent.trim();
            if (text.includes('Explore & Learn') || this.isTranslationOf(text, 'sections.exploreLearn')) {
                title.textContent = this.t('sections.exploreLearn');
            }
            else if (text.includes('Voices from around') || this.isTranslationOf(text, 'sections.voices')) {
                title.textContent = this.t('sections.voices');
            }
        });

        // CTA title
        document.querySelectorAll('.cta-title').forEach(title => {
            const text = title.textContent.trim();
            if (text.includes('You are not alone') || this.isTranslationOf(text, 'sections.notAlone')) {
                title.textContent = this.t('sections.notAlone');
            }
        });

        // Newsletter title
        document.querySelectorAll('.newsletter-text h3').forEach(h3 => {
            const text = h3.textContent.trim();
            if (text.includes('Stay Connected') || this.isTranslationOf(text, 'sections.stayConnected')) {
                h3.textContent = this.t('sections.stayConnected');
            }
        });

        // Feature card titles
        document.querySelectorAll('.feature-content h3').forEach(h3 => {
            const text = h3.textContent.trim();
            if (text.includes('The Science') || this.isTranslationOf(text, 'sections.science')) {
                h3.textContent = this.t('sections.science');
            }
            else if (text.includes('Myths vs Facts') || this.isTranslationOf(text, 'nav.myths')) {
                h3.textContent = this.t('nav.myths');
            }
            else if (text.includes('Global Stories') || this.isTranslationOf(text, 'sections.globalStories')) {
                h3.textContent = this.t('sections.globalStories');
            }
            else if (text.includes('Find Support') || this.isTranslationOf(text, 'sections.findSupport')) {
                h3.textContent = this.t('sections.findSupport');
            }
            else if (text.includes('Wellness & Care') || this.isTranslationOf(text, 'sections.wellness')) {
                h3.textContent = this.t('sections.wellness');
            }
        });

        // Feature links (Explore)
        document.querySelectorAll('.feature-link').forEach(link => {
            this.updateTextContent(link, this.t('common.explore'));
        });

        // Scroll indicator
        const scrollIndicator = document.querySelector('.scroll-indicator span');
        if (scrollIndicator) {
            scrollIndicator.textContent = this.t('common.scrollExplore');
        }
    },

    updateTextContent(el, newText) {
        // Check if element has child elements we need to preserve
        const hasChildElements = Array.from(el.childNodes).some(node => node.nodeType === 1);
        
        if (hasChildElements) {
            // Find and update only text nodes
            Array.from(el.childNodes).forEach(node => {
                if (node.nodeType === 3 && node.textContent.trim()) {
                    node.textContent = newText + ' ';
                }
            });
        } else {
            el.textContent = newText;
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    I18n.init();
});
