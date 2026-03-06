# Copilot Instructions for Omprakash Portfolio

## Project Overview
Modern single-page React portfolio with Vite, featuring smooth scroll via Lenis, theming, and component-based UI system.

## Architecture & Components

### Component Structure
- **Page components** (`src/components/*`): Hero, About, Skills, Projects, Contact — full-page sections rendered in [App.jsx](../src/App.jsx)
- **UI primitives** (`src/ui/*`): Badge, Button, Card, Section — reusable styled components with variant props
- **Single entry point**: [App.jsx](../src/App.jsx) composes all sections vertically in a fixed order

### Styling System
All styles live in [src/index.css](../src/index.css) (~750 lines). CSS class naming follows BEM-like pattern:
- Component base: `.ui-button`, `.ui-card`, `.site-header`
- Variants/modifiers: `.ui-button--primary`, `.ui-card--hover`, `.ui-section--visible`
- Elements: `.ui-card__content`, `.ui-card__shine`, `.ui-button__glow`

**Never create separate CSS files.** Add new styles to [index.css](../src/index.css) following existing naming conventions.

### Theme System
- CSS custom properties in `:root` (dark) and `[data-theme="light"]` at top of [index.css](../src/index.css)
- Theme persists to localStorage, respects saved theme before first paint (see [index.html](../index.html) inline script)
- Toggle via [Header.jsx](../src/components/Header.jsx) — manages `data-theme` attribute on `<html>`

### Smooth Scroll (Lenis)
- Custom hook [useLenis.js](../src/hooks/useLenis.js) initializes Lenis with easing config
- Called once in [App.jsx](../src/App.jsx) — don't call in child components
- Disables native `scroll-behavior` in CSS (see [index.css](../src/index.css))

### Animation Pattern
[Section.jsx](../src/ui/Section.jsx) uses IntersectionObserver to add `.ui-section--visible` class on scroll into view. Corresponding CSS in [index.css](../src/index.css) handles fade-in animations via opacity/transform transitions.

## Development Workflow

**Commands:**
```bash
npm run dev      # Start dev server (Vite default port 5173)
npm run build    # Production build to dist/
npm run preview  # Preview production build
```

**Testing:** No test suite configured. Manual testing only.

**Fonts:** Google Fonts "Space Grotesk" loaded in [index.html](../index.html), fallbacks to Inter/system fonts.

## Project-Specific Conventions

1. **UI component variants**: Pass `variant` prop (e.g., `variant="primary"`) to Button, Badge; `hover` boolean to Card
2. **Section IDs**: Every page component gets `<Section id="about">` for anchor navigation from Header
3. **Projects data**: Hardcoded array in [Projects.jsx](../src/components/Projects.jsx) — edit directly, no external config
4. **Assets**: Images in `src/assets/`, referenced via Vite imports (e.g., `import avatar from './assets/avatar.svg'`)

## Adding New Features

**New page section**: Create component in `src/components/`, wrap in `<Section>`, add to [App.jsx](../src/App.jsx) import/render list, add nav link to [Header.jsx](../src/components/Header.jsx)

**New UI component**: Create in `src/ui/`, add corresponding `.ui-*` styles to [index.css](../src/index.css) with variants as modifiers

**Theme colors**: Add CSS custom property to both `:root` and `[data-theme="light"]` blocks in [index.css](../src/index.css)

## Dependencies
- **React 18**: Functional components, hooks only (no class components in codebase)
- **Lenis**: Smooth scroll library, config in [useLenis.js](../src/hooks/useLenis.js)
- **Vite**: Zero additional config — using defaults from package.json scripts
