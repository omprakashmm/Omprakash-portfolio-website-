/**
 * Smooth scroll utilities for Lenis
 */

/**
 * Scroll to a specific element smoothly
 * @param {string} selector - CSS selector for the target element
 * @param {object} options - Scroll options
 */
export const scrollToElement = (selector, options = {}) => {
    const element = document.querySelector(selector)
    if (!element) {
        console.warn(`Element with selector "${selector}" not found`)
        return
    }

    if (window.lenis) {
        window.lenis.scrollTo(element, {
            offset: options.offset || 0,
            duration: options.duration || 1.2,
            easing: options.easing || ((t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))),
            ...options
        })
    } else {
        element.scrollIntoView({ behavior: 'smooth', ...options })
    }
}

/**
 * Scroll to top of page
 * @param {object} options - Scroll options
 */
export const scrollToTop = (options = {}) => {
    if (window.lenis) {
        window.lenis.scrollTo(0, {
            duration: options.duration || 1.5,
            easing: options.easing || ((t) => 1 - Math.pow(1 - t, 3)),
            ...options
        })
    } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }
}

/**
 * Scroll to a specific position
 * @param {number} position - Y position to scroll to
 * @param {object} options - Scroll options
 */
export const scrollToPosition = (position, options = {}) => {
    if (window.lenis) {
        window.lenis.scrollTo(position, {
            duration: options.duration || 1.2,
            easing: options.easing || ((t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))),
            ...options
        })
    } else {
        window.scrollTo({ top: position, behavior: 'smooth' })
    }
}

/**
 * Stop smooth scrolling
 */
export const stopScroll = () => {
    if (window.lenis) {
        window.lenis.stop()
    }
}

/**
 * Resume smooth scrolling
 */
export const startScroll = () => {
    if (window.lenis) {
        window.lenis.start()
    }
}
