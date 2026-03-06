import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

export function useLenis() {
  const lenisRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    // Initialize Lenis with optimized settings for premium smooth scrolling
    lenisRef.current = new Lenis({
      duration: 1.2, // Smooth scroll duration
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Smooth easing
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1, // Adjust scroll speed
      smoothTouch: false, // Disable on touch for better mobile performance
      touchMultiplier: 2,
      infinite: false,
      autoResize: true, // Auto-resize on window resize
      syncTouch: true, // Better touch handling
      syncTouchLerp: 0.1, // Touch lerp value
      touchInertiaMultiplier: 35, // Touch inertia
    })

    // Optimized RAF loop with proper time handling
    function raf(time) {
      lenisRef.current?.raf(time)
      rafRef.current = requestAnimationFrame(raf)
    }

    rafRef.current = requestAnimationFrame(raf)

    // Expose lenis instance globally for programmatic scrolling
    window.lenis = lenisRef.current

    // Cleanup
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
      if (lenisRef.current) {
        lenisRef.current.destroy()
        delete window.lenis
      }
    }
  }, [])

  return lenisRef.current
}
