import { useEffect, useRef } from 'react';

export function useScrollReveal<T extends HTMLElement>() {
    const ref = useRef<T>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const revealSelectors = '.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-clip';

        // Collect all elements that need .visible added
        const revealTargets: Element[] = [];
        if (el.matches(revealSelectors)) {
            revealTargets.push(el);
        }
        el.querySelectorAll(revealSelectors).forEach((t) => revealTargets.push(t));

        if (revealTargets.length === 0) return;

        // Observe the container element itself as the trigger.
        // This avoids clip-path on children (e.g. reveal-clip) interfering
        // with IntersectionObserver's intersection calculations.
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        revealTargets.forEach((t) => t.classList.add('visible'));
                        observer.unobserve(el);
                    }
                });
            },
            {
                threshold: 0.15,
                rootMargin: '0px 0px -50px 0px',
            }
        );

        observer.observe(el);

        return () => {
            observer.unobserve(el);
        };
    }, []);

    return ref;
}
