# Smooth Scrolling Implementation with Lenis

## Overview
Your portfolio now uses **Lenis**, a premium smooth scrolling library that provides buttery-smooth, lag-free scrolling experience. Lenis is used by top agencies and is known for its performance and reliability.

## Features Implemented

### ✅ Core Features
- **Smooth Wheel Scrolling**: Natural, momentum-based scrolling
- **Optimized Performance**: 60fps smooth scrolling with no lag
- **Touch Support**: Optimized for mobile devices
- **Programmatic Scrolling**: Smooth navigation to sections
- **Auto-resize**: Automatically adjusts to content changes

### ✅ Integration Points
1. **App.jsx** - Main Lenis initialization
2. **Header.jsx** - Smooth navigation links
3. **useLenis.js** - Custom React hook for Lenis
4. **scroll.js** - Utility functions for programmatic scrolling

## How It Works

### Initialization
Lenis is initialized in `App.jsx` using the `useLenis()` hook:

```javascript
import { useLenis } from './hooks/useLenis'

export default function App() {
  useLenis() // Initialize smooth scrolling
  // ... rest of component
}
```

### Navigation
Navigation links use smooth scrolling with proper offset for the fixed header:

```javascript
import { scrollToElement } from '../utils/scroll'

const handleNavClick = (e, selector) => {
  e.preventDefault()
  scrollToElement(selector, {
    offset: -100, // Offset for fixed header
    duration: 1.2,
  })
}
```

## Configuration

### Lenis Settings (in `useLenis.js`)
```javascript
{
  duration: 1.2,              // Scroll duration in seconds
  easing: (t) => ...,         // Easing function
  smoothWheel: true,          // Enable smooth wheel scrolling
  wheelMultiplier: 1,         // Scroll speed (higher = faster)
  smoothTouch: false,         // Disabled for better mobile performance
  touchMultiplier: 2,         // Touch scroll speed
  autoResize: true,           // Auto-resize on window resize
  syncTouch: true,            // Better touch handling
  touchInertiaMultiplier: 35  // Touch inertia
}
```

### Customization Options

#### Adjust Scroll Speed
Change `wheelMultiplier` in `useLenis.js`:
- `0.5` = Slower scrolling
- `1.0` = Default speed
- `1.5` = Faster scrolling

#### Adjust Scroll Duration
Change `duration` in `useLenis.js`:
- `0.8` = Faster response
- `1.2` = Default (recommended)
- `1.8` = Slower, more dramatic

#### Change Easing
Modify the `easing` function for different scroll feel:
```javascript
// Linear
easing: (t) => t

// Ease out (default)
easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))

// Ease in-out
easing: (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
```

## Utility Functions

### Scroll to Element
```javascript
import { scrollToElement } from './utils/scroll'

scrollToElement('#about', {
  offset: -100,    // Offset from top
  duration: 1.2,   // Duration in seconds
})
```

### Scroll to Top
```javascript
import { scrollToTop } from './utils/scroll'

scrollToTop({
  duration: 1.5
})
```

### Scroll to Position
```javascript
import { scrollToPosition } from './utils/scroll'

scrollToPosition(500, {
  duration: 1.0
})
```

### Stop/Start Scrolling
```javascript
import { stopScroll, startScroll } from './utils/scroll'

stopScroll()  // Disable scrolling (useful for modals)
startScroll() // Re-enable scrolling
```

## Performance Tips

1. **Avoid Conflicting CSS**: Don't use `scroll-behavior: smooth` on elements
2. **Use Transform**: For animations, use `transform` instead of `top/left`
3. **Optimize Images**: Large images can affect scroll performance
4. **Debounce Resize**: Window resize handlers should be debounced

## Browser Support
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## Troubleshooting

### Scrolling feels laggy
1. Check if you have heavy animations running
2. Reduce `wheelMultiplier` value
3. Disable browser extensions that might interfere

### Scroll doesn't work on mobile
- `smoothTouch` is disabled by default for better performance
- Enable it in `useLenis.js` if needed

### Navigation links don't scroll
- Ensure sections have proper `id` attributes
- Check that `scrollToElement` is imported correctly

## Advanced Usage

### Custom Scroll Events
```javascript
useEffect(() => {
  if (window.lenis) {
    window.lenis.on('scroll', (e) => {
      console.log('Scroll position:', e.scroll)
    })
  }
}, [])
```

### Scroll to Element on Mount
```javascript
useEffect(() => {
  const hash = window.location.hash
  if (hash) {
    setTimeout(() => {
      scrollToElement(hash, { duration: 1.5 })
    }, 100)
  }
}, [])
```

## Resources
- [Lenis Documentation](https://github.com/studio-freight/lenis)
- [Lenis Examples](https://lenis.studiofreight.com/)

## Credits
Lenis is developed by [Studio Freight](https://www.studiofreight.com/)
