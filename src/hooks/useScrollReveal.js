import { useEffect, useRef } from 'react'

/**
 * Fires {className} 'visible' on elements matching {selector}
 * when they enter the viewport.
 */
export function useScrollReveal(selector = '.fade-in-up, .fade-in') {
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add('visible')
                        observer.unobserve(e.target)
                    }
                })
            },
            { threshold: 0.12 }
        )

        const targets = document.querySelectorAll(selector)
        targets.forEach((el) => observer.observe(el))

        return () => observer.disconnect()
    }, [selector])
}
