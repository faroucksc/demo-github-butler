/**
 * faso.dev Landing Page JavaScript
 * Following DSL constraints: Privacy-first analytics, accessibility, performance
 * Traceability: FASO-JS-001
 */

// Internationalization data
const translations = {
  en: {
    'nav.home': 'Home',
    'nav.tools': 'Tools',
    'nav.community': 'Community',
    'nav.resources': 'Resources',
    'nav.contact': 'Contact',
    'hero.headline': 'Empowering West African Developers',
    'hero.subheadline': 'Tools and resources to augment your development journey across West Africa',
    'hero.cta': 'Get Started',
    'tools.title': 'Developer Tools & Services',
    'tools.dev_env.title': 'Development Environment',
    'tools.dev_env.description': 'Cloud-based IDEs optimized for African connectivity',
    'tools.collaboration.title': 'Collaboration Platform',
    'tools.collaboration.description': 'Connect with developers across West Africa',
    'tools.learning.title': 'Learning Resources',
    'tools.learning.description': 'Curated content in English and French',
    'tools.mentorship.title': 'Mentorship Network',
    'tools.mentorship.description': 'Connect with experienced African tech leaders',
    'tools.showcase.title': 'Project Showcase',
    'tools.showcase.description': 'Display your work to the African tech community',
    'tools.career.title': 'Career Opportunities',
    'tools.career.description': 'Job board focused on West African markets',
    'community.title': 'Growing West African Developer Community',
    'community.stats.developers': 'Active Developers',
    'community.stats.countries': 'Countries Represented',
    'community.stats.projects': 'Projects Completed',
    'community.testimonial1.quote': 'faso.dev connected me with mentors who understand the unique challenges of developing in West Africa.',
    'community.testimonial1.author': '- Aminata K., Full-Stack Developer, Senegal',
    'community.testimonial2.quote': 'The bilingual resources made learning accessible in my native language while building global skills.',
    'community.testimonial2.author': '- Ibrahim D., Mobile Developer, Burkina Faso',
    'community.testimonial3.quote': 'Through faso.dev, I found opportunities that value African talent and perspective.',
    'community.testimonial3.author': '- Grace A., DevOps Engineer, Ghana',
    'resources.title': 'Resources & Learning Paths',
    'resources.tutorials.title': 'Tutorials',
    'resources.tutorials.description': 'Beginner-friendly guides in English and French',
    'resources.documentation.title': 'Documentation',
    'resources.documentation.description': 'Comprehensive searchable technical docs',
    'resources.examples.title': 'Code Examples',
    'resources.examples.description': 'Practical applications with GitHub integration',
    'resources.webinars.title': 'Webinars',
    'resources.webinars.description': 'Live sessions with timezone consideration',
    'resources.explore': 'Explore',
    'footer.company.title': 'faso.dev',
    'footer.company.description': 'Empowering developers across West Africa with tools, community, and opportunities.',
    'footer.platform.title': 'Platform',
    'footer.platform.tools': 'Tools',
    'footer.platform.community': 'Community',
    'footer.platform.pricing': 'Pricing',
    'footer.platform.api': 'API',
    'footer.resources.title': 'Resources',
    'footer.resources.tutorials': 'Tutorials',
    'footer.resources.docs': 'Documentation',
    'footer.resources.blog': 'Blog',
    'footer.resources.changelog': 'Changelog',
    'footer.support.title': 'Support',
    'footer.support.contact': 'Contact',
    'footer.support.help': 'Help Center',
    'footer.support.privacy': 'Privacy',
    'footer.support.terms': 'Terms',
    'footer.newsletter.title': 'Stay Updated',
    'footer.newsletter.description': 'Get the latest news and resources for West African developers.',
    'footer.newsletter.placeholder': 'Enter your email',
    'footer.newsletter.subscribe': 'Subscribe',
    'footer.copyright': 'All rights reserved.',
    'footer.location': 'Proudly serving West African developers from Ouagadougou to Lagos.'
  },
  fr: {
    'nav.home': 'Accueil',
    'nav.tools': 'Outils',
    'nav.community': 'Communauté',
    'nav.resources': 'Ressources',
    'nav.contact': 'Contact',
    'hero.headline': 'Autonomiser les Développeurs Ouest-Africains',
    'hero.subheadline': 'Outils et ressources pour augmenter votre parcours de développement en Afrique de l\'Ouest',
    'hero.cta': 'Commencer',
    'tools.title': 'Outils et Services pour Développeurs',
    'tools.dev_env.title': 'Environnement de Développement',
    'tools.dev_env.description': 'IDEs cloud optimisés pour la connectivité africaine',
    'tools.collaboration.title': 'Plateforme de Collaboration',
    'tools.collaboration.description': 'Connectez-vous avec des développeurs d\'Afrique de l\'Ouest',
    'tools.learning.title': 'Ressources d\'Apprentissage',
    'tools.learning.description': 'Contenu sélectionné en anglais et français',
    'tools.mentorship.title': 'Réseau de Mentorat',
    'tools.mentorship.description': 'Connectez-vous avec des leaders tech africains expérimentés',
    'tools.showcase.title': 'Vitrine de Projets',
    'tools.showcase.description': 'Présentez votre travail à la communauté tech africaine',
    'tools.career.title': 'Opportunités de Carrière',
    'tools.career.description': 'Tableau d\'emplois axé sur les marchés ouest-africains',
    'community.title': 'Communauté Croissante de Développeurs Ouest-Africains',
    'community.stats.developers': 'Développeurs Actifs',
    'community.stats.countries': 'Pays Représentés',
    'community.stats.projects': 'Projets Complétés',
    'community.testimonial1.quote': 'faso.dev m\'a connecté avec des mentors qui comprennent les défis uniques du développement en Afrique de l\'Ouest.',
    'community.testimonial1.author': '- Aminata K., Développeuse Full-Stack, Sénégal',
    'community.testimonial2.quote': 'Les ressources bilingues ont rendu l\'apprentissage accessible dans ma langue natale tout en développant des compétences mondiales.',
    'community.testimonial2.author': '- Ibrahim D., Développeur Mobile, Burkina Faso',
    'community.testimonial3.quote': 'Grâce à faso.dev, j\'ai trouvé des opportunités qui valorisent le talent et la perspective africains.',
    'community.testimonial3.author': '- Grace A., Ingénieure DevOps, Ghana',
    'resources.title': 'Ressources et Parcours d\'Apprentissage',
    'resources.tutorials.title': 'Tutoriels',
    'resources.tutorials.description': 'Guides conviviaux pour débutants en anglais et français',
    'resources.documentation.title': 'Documentation',
    'resources.documentation.description': 'Documentation technique complète et consultable',
    'resources.examples.title': 'Exemples de Code',
    'resources.examples.description': 'Applications pratiques avec intégration GitHub',
    'resources.webinars.title': 'Webinaires',
    'resources.webinars.description': 'Sessions en direct avec considération des fuseaux horaires',
    'resources.explore': 'Explorer',
    'footer.company.title': 'faso.dev',
    'footer.company.description': 'Autonomiser les développeurs à travers l\'Afrique de l\'Ouest avec des outils, une communauté et des opportunités.',
    'footer.platform.title': 'Plateforme',
    'footer.platform.tools': 'Outils',
    'footer.platform.community': 'Communauté',
    'footer.platform.pricing': 'Tarifs',
    'footer.platform.api': 'API',
    'footer.resources.title': 'Ressources',
    'footer.resources.tutorials': 'Tutoriels',
    'footer.resources.docs': 'Documentation',
    'footer.resources.blog': 'Blog',
    'footer.resources.changelog': 'Journal des modifications',
    'footer.support.title': 'Support',
    'footer.support.contact': 'Contact',
    'footer.support.help': 'Centre d\'aide',
    'footer.support.privacy': 'Confidentialité',
    'footer.support.terms': 'Conditions',
    'footer.newsletter.title': 'Restez Informé',
    'footer.newsletter.description': 'Recevez les dernières nouvelles et ressources pour les développeurs ouest-africains.',
    'footer.newsletter.placeholder': 'Entrez votre email',
    'footer.newsletter.subscribe': 'S\'abonner',
    'footer.copyright': 'Tous droits réservés.',
    'footer.location': 'Fièrement au service des développeurs ouest-africains de Ouagadougou à Lagos.'
  }
};

// Current language state
let currentLanguage = 'en';

// Mobile navigation state
let mobileNavOpen = false;

// Testimonial rotation state
let currentTestimonial = 0;
let testimonialInterval;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

/**
 * Initialize the application
 * Traceability: FASO-JS-INIT-001
 */
function initializeApp() {
  setupMobileNavigation();
  setupSmoothScrolling();
  setupTestimonialRotation();
  setupIntersectionObserver();
  setupAnalytics();
  loadUserPreferences();

  // Track page load
  window.fasoAnalytics.track('landing_page_view', {
    timestamp: new Date().toISOString(),
    language: currentLanguage,
    userAgent: navigator.userAgent,
    viewport: {
      width: window.innerWidth,
      height: window.innerHeight
    }
  });
}

/**
 * Setup mobile navigation functionality
 * Traceability: FASO-JS-NAV-001
 */
function setupMobileNavigation() {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (!navToggle || !navMenu) return;

  navToggle.addEventListener('click', function() {
    toggleMobileNav();
  });

  // Close mobile nav when clicking on menu items
  navMenu.addEventListener('click', function(e) {
    if (e.target.tagName === 'A') {
      closeMobileNav();
    }
  });

  // Close mobile nav when pressing escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && mobileNavOpen) {
      closeMobileNav();
    }
  });
}

/**
 * Toggle mobile navigation
 */
function toggleMobileNav() {
  const navMenu = document.querySelector('.nav-menu');
  const navToggle = document.querySelector('.nav-toggle');

  mobileNavOpen = !mobileNavOpen;

  if (mobileNavOpen) {
    navMenu.style.display = 'flex';
    navMenu.style.position = 'absolute';
    navMenu.style.top = '100%';
    navMenu.style.left = '0';
    navMenu.style.right = '0';
    navMenu.style.backgroundColor = 'var(--background-light)';
    navMenu.style.flexDirection = 'column';
    navMenu.style.padding = 'var(--space-lg)';
    navMenu.style.boxShadow = '0 4px 20px var(--shadow)';
    navToggle.setAttribute('aria-expanded', 'true');
  } else {
    closeMobileNav();
  }

  window.fasoAnalytics.track('mobile_nav_toggle', {
    isOpen: mobileNavOpen
  });
}

/**
 * Close mobile navigation
 */
function closeMobileNav() {
  const navMenu = document.querySelector('.nav-menu');
  const navToggle = document.querySelector('.nav-toggle');

  mobileNavOpen = false;
  navMenu.style.display = '';
  navMenu.style.position = '';
  navMenu.style.top = '';
  navMenu.style.left = '';
  navMenu.style.right = '';
  navMenu.style.backgroundColor = '';
  navMenu.style.flexDirection = '';
  navMenu.style.padding = '';
  navMenu.style.boxShadow = '';
  navToggle.setAttribute('aria-expanded', 'false');
}

/**
 * Setup smooth scrolling for navigation links
 * Traceability: FASO-JS-SCROLL-001
 */
function setupSmoothScrolling() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();

      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.offsetTop - headerHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        window.fasoAnalytics.track('navigation_click', {
          target: targetId,
          method: 'smooth_scroll'
        });
      }
    });
  });
}

/**
 * Setup testimonial rotation
 * Traceability: FASO-JS-TESTIMONIAL-001
 */
function setupTestimonialRotation() {
  const testimonials = document.querySelectorAll('.testimonial');
  const dots = document.querySelectorAll('.dot');

  if (testimonials.length === 0) return;

  // Auto-rotation every 5 seconds
  testimonialInterval = setInterval(() => {
    const nextTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(nextTestimonial);
  }, 5000);

  // Pause rotation on hover
  const testimonialContainer = document.querySelector('.testimonials-container');
  if (testimonialContainer) {
    testimonialContainer.addEventListener('mouseenter', () => {
      clearInterval(testimonialInterval);
    });

    testimonialContainer.addEventListener('mouseleave', () => {
      testimonialInterval = setInterval(() => {
        const nextTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(nextTestimonial);
      }, 5000);
    });
  }
}

/**
 * Show specific testimonial
 * @param {number} index - Testimonial index to show
 */
function showTestimonial(index) {
  const testimonials = document.querySelectorAll('.testimonial');
  const dots = document.querySelectorAll('.dot');

  if (index >= testimonials.length || index < 0) return;

  // Hide all testimonials and deactivate dots
  testimonials.forEach(testimonial => testimonial.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  // Show selected testimonial and activate corresponding dot
  testimonials[index].classList.add('active');
  if (dots[index]) dots[index].classList.add('active');

  currentTestimonial = index;

  window.fasoAnalytics.track('testimonial_view', {
    testimonialIndex: index,
    method: 'rotation'
  });
}

/**
 * Setup intersection observer for animations
 * Traceability: FASO-JS-ANIM-001
 */
function setupIntersectionObserver() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in-up');

        // Track section visibility
        const sectionName = entry.target.id || entry.target.className;
        window.fasoAnalytics.track('section_view', {
          section: sectionName,
          timestamp: new Date().toISOString()
        });
      }
    });
  }, observerOptions);

  // Observe sections
  const sections = document.querySelectorAll('section, .tool-card, .stat-card, .resource-category');
  sections.forEach(section => {
    observer.observe(section);
  });
}

/**
 * Setup privacy-first analytics
 * Traceability: FASO-JS-ANALYTICS-001
 */
function setupAnalytics() {
  // Enhance the global analytics object
  window.fasoAnalytics = {
    track: function(event, data = {}) {
      // Privacy-first approach - no personal data stored
      const eventData = {
        event: event,
        timestamp: new Date().toISOString(),
        page: window.location.pathname,
        language: currentLanguage,
        ...data
      };

      // In production, this would send to your analytics service
      console.log('📊 Analytics:', eventData);

      // Store in sessionStorage for session-based insights only
      const sessionEvents = JSON.parse(sessionStorage.getItem('faso_session_events') || '[]');
      sessionEvents.push(eventData);
      sessionStorage.setItem('faso_session_events', JSON.stringify(sessionEvents.slice(-50))); // Keep last 50 events
    },

    getUserJourney: function() {
      return JSON.parse(sessionStorage.getItem('faso_session_events') || '[]');
    }
  };
}

/**
 * Language switching functionality
 * Traceability: FASO-JS-I18N-001
 * @param {string} language - Language code ('en' or 'fr')
 */
function switchLanguage(language) {
  if (!translations[language]) {
    console.warn(`Language ${language} not supported`);
    return;
  }

  currentLanguage = language;
  document.documentElement.lang = language;

  // Update all translatable elements
  const translatableElements = document.querySelectorAll('[data-i18n]');
  translatableElements.forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[language][key]) {
      element.textContent = translations[language][key];
    }
  });

  // Update placeholder texts
  const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
  placeholderElements.forEach(element => {
    const key = element.getAttribute('data-i18n-placeholder');
    if (translations[language][key]) {
      element.placeholder = translations[language][key];
    }
  });

  // Save language preference
  localStorage.setItem('faso_language_preference', language);

  window.fasoAnalytics.track('language_change', {
    newLanguage: language,
    previousLanguage: currentLanguage
  });
}

/**
 * Load user preferences
 * Traceability: FASO-JS-PREFS-001
 */
function loadUserPreferences() {
  // Load saved language preference
  const savedLanguage = localStorage.getItem('faso_language_preference');
  if (savedLanguage && translations[savedLanguage]) {
    const languageSelector = document.querySelector('.language-selector');
    if (languageSelector) {
      languageSelector.value = savedLanguage;
      switchLanguage(savedLanguage);
    }
  }

  // Detect user's preferred language from browser
  if (!savedLanguage) {
    const browserLanguage = navigator.language.split('-')[0];
    if (translations[browserLanguage]) {
      const languageSelector = document.querySelector('.language-selector');
      if (languageSelector) {
        languageSelector.value = browserLanguage;
        switchLanguage(browserLanguage);
      }
    }
  }
}

/**
 * Handle newsletter signup
 * Traceability: FASO-JS-NEWSLETTER-001
 * @param {Event} event - Form submit event
 */
function handleNewsletterSignup(event) {
  event.preventDefault();

  const form = event.target;
  const emailInput = form.querySelector('input[type="email"]');
  const submitButton = form.querySelector('button[type="submit"]');

  if (!emailInput.value) {
    showMessage('Please enter a valid email address', 'error');
    return;
  }

  // Disable form during submission
  submitButton.disabled = true;
  submitButton.textContent = currentLanguage === 'fr' ? 'Envoi...' : 'Sending...';

  // Simulate API call (replace with actual implementation)
  setTimeout(() => {
    // Success simulation
    showMessage(
      currentLanguage === 'fr'
        ? 'Merci pour votre inscription!'
        : 'Thank you for subscribing!',
      'success'
    );

    form.reset();
    submitButton.disabled = false;
    submitButton.textContent = translations[currentLanguage]['footer.newsletter.subscribe'];

    window.fasoAnalytics.track('newsletter_subscribe', {
      email_domain: emailInput.value.split('@')[1],
      language: currentLanguage
    });
  }, 1000);
}

/**
 * Show user messages
 * @param {string} message - Message to display
 * @param {string} type - Message type ('success' or 'error')
 */
function showMessage(message, type) {
  // Remove existing messages
  const existingMessages = document.querySelectorAll('.message');
  existingMessages.forEach(msg => msg.remove());

  // Create new message
  const messageElement = document.createElement('div');
  messageElement.className = `message ${type}-message`;
  messageElement.textContent = message;
  messageElement.setAttribute('role', 'alert');
  messageElement.setAttribute('aria-live', 'polite');

  // Insert after newsletter form
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.insertAdjacentElement('afterend', messageElement);

    // Auto-remove after 5 seconds
    setTimeout(() => {
      messageElement.remove();
    }, 5000);
  }
}

/**
 * Handle page unload for cleanup
 */
window.addEventListener('beforeunload', function() {
  // Clear intervals
  if (testimonialInterval) {
    clearInterval(testimonialInterval);
  }

  // Track session end
  window.fasoAnalytics.track('session_end', {
    sessionDuration: Date.now() - (performance.timing.navigationStart || 0),
    userJourney: window.fasoAnalytics.getUserJourney()
  });
});

/**
 * Handle resize events for responsive adjustments
 */
let resizeTimeout;
window.addEventListener('resize', function() {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    // Close mobile nav on resize to desktop
    if (window.innerWidth >= 768 && mobileNavOpen) {
      closeMobileNav();
    }

    window.fasoAnalytics.track('viewport_change', {
      width: window.innerWidth,
      height: window.innerHeight
    });
  }, 250);
});

/**
 * Performance monitoring
 * Traceability: FASO-JS-PERF-001
 */
window.addEventListener('load', function() {
  // Measure performance metrics
  setTimeout(() => {
    const navigation = performance.getEntriesByType('navigation')[0];
    const paintEntries = performance.getEntriesByType('paint');

    const metrics = {
      loadTime: navigation.loadEventEnd - navigation.fetchStart,
      domContentLoaded: navigation.domContentLoadedEventEnd - navigation.fetchStart,
      firstPaint: paintEntries.find(entry => entry.name === 'first-paint')?.startTime,
      firstContentfulPaint: paintEntries.find(entry => entry.name === 'first-contentful-paint')?.startTime,
      connectionType: navigator.connection?.effectiveType || 'unknown'
    };

    window.fasoAnalytics.track('performance_metrics', metrics);

    // Warn if performance is below DSL thresholds
    if (metrics.loadTime > 3000) {
      console.warn('⚠️  Page load time exceeds DSL constraint of 3 seconds:', metrics.loadTime + 'ms');
    }
  }, 0);
});

// Export functions for global access
window.switchLanguage = switchLanguage;
window.showTestimonial = showTestimonial;
window.handleNewsletterSignup = handleNewsletterSignup;