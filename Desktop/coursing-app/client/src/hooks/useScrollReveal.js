import { useEffect } from 'react';

/**
 * Adds .visible to any element with .reveal, .reveal-left,
 * .reveal-right, or .reveal-scale when it enters the viewport.
 */
export default function useScrollReveal() {
    useEffect(() => {
        const selectors = '.reveal, .reveal-left, .reveal-right, .reveal-scale';
        const elements = document.querySelectorAll(selectors);

        if (!elements.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target); // animate once
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        elements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, []);
}
