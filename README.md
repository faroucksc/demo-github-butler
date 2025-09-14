# faso.dev - West African Developer Empowerment Platform

A landing page built following a comprehensive DSL specification for empowering developers across West Africa.

## 🌍 About

faso.dev provides tools, resources, and community support to augment the development journey of programmers across West Africa, with a focus on bilingual accessibility (English/French) and cultural relevance.

## 🏗️ Architecture

This project follows the DSL specification defined in `faso-dev-landing.yaml` with:

- **Traceability**: Every component has unique tracking IDs (FASO-HDR-001, etc.)
- **Constraints**: Performance budgets, accessibility standards (WCAG AA), mobile-first design
- **Structure**: 6 main sections with defined conventions and component limits
- **West African Design**: Color palette inspired by African nature and cultural elements

## 📁 Project Structure

```
├── faso-dev-landing.yaml    # DSL specification
├── index.html              # Main HTML structure
├── src/
│   ├── css/
│   │   └── main.css        # Comprehensive styles with mobile-first approach
│   ├── js/
│   │   └── main.js         # Interactive functionality with i18n support
│   └── assets/
│       └── images/         # SVG graphics optimized for performance
└── package.json            # Project configuration
```

## 🚀 Features

### Core Functionality
- **Bilingual Support**: Seamless switching between English and French
- **Mobile-First Design**: Responsive across all device sizes (320px+)
- **Performance Optimized**: 3-second load time target, lazy loading
- **Accessibility**: WCAG AA compliance, screen reader support
- **Privacy-First Analytics**: Session-based tracking without personal data

### Sections
1. **Header** (FASO-HDR-001): Navigation with language selector
2. **Hero** (FASO-HERO-001): Value proposition with African-themed illustration
3. **Tools** (FASO-TOOLS-001): 6 developer service categories
4. **Community** (FASO-COMM-001): Statistics and testimonials
5. **Resources** (FASO-RES-001): Learning materials and documentation
6. **Footer** (FASO-FTR-001): Links, newsletter signup, social media

### West African Design Elements
- **Colors**: Forest green (#2D5A27), Golden orange (#F4A259), Deep teal (#264653)
- **Cultural Imagery**: Baobab tree symbols, geometric patterns
- **Local Context**: Timezone considerations (GMT to GMT+1), regional testimonials

## 🛠️ Development

### Prerequisites
- Modern web browser
- Local web server (Python's `http.server` or similar)

### Getting Started

1. **Start development server**
   ```bash
   python3 -m http.server 8000
   ```

2. **Open in browser**
   ```
   http://localhost:8000
   ```

### Build Process
```bash
bun run build  # Production build (if using Bun)
```

### Testing
- Test responsive design at breakpoints: 320px, 768px, 1024px+
- Validate accessibility with screen readers
- Check performance with Lighthouse (target: >90 score)
- Test bilingual functionality

## 📋 DSL Compliance

This implementation follows all constraints from `faso-dev-landing.yaml`:

- ✅ **Performance**: <3s load time, lazy loading, WebP images with fallback
- ✅ **Accessibility**: WCAG AA, 44px touch targets, alt text, screen reader support
- ✅ **Mobile-First**: 320px minimum width, progressive enhancement
- ✅ **Bilingual**: English/French with cultural adaptation
- ✅ **West African Context**: Local testimonials, timezone awareness, regional design
- ✅ **Privacy**: GDPR compliant, session-only analytics, no personal data storage

## 🎯 Analytics & Tracking

Privacy-first analytics implementation:
- Session-based event tracking
- No personal data collection
- Performance monitoring
- User journey mapping
- GDPR compliance

## 🌐 Internationalization

Full bilingual support with:
- **Language Detection**: Browser preference detection
- **Content Translation**: Complete UI and content translation
- **Cultural Adaptation**: Regional context, date formats, currencies
- **Persistent Preferences**: LocalStorage for user language choice

## 📊 Performance Targets

Per DSL specification:
- **Load Time**: <3 seconds
- **First Contentful Paint**: <1.5s
- **Cumulative Layout Shift**: <0.1
- **Lighthouse Score**: >90
- **Image Optimization**: <500KB per image

---

**Built with ❤️ for West African developers**
*From Ouagadougou to Lagos, empowering the next generation of African tech talent.*