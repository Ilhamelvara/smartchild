import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export function ScrollReveal({
    children,
    variant = 'fade-up',
    delay = 0,
    duration = 700,
    distance,
    threshold = 0.12,
    once = true,
    immediate = false,
    className = '',
    as: Component = 'div',
    style = {},
    ...props
}) {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (typeof window === 'undefined') {
            setIsVisible(true);
            return;
        }

        const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
        if (prefersReduced) {
            setIsVisible(true);
            return;
        }

        if (immediate) {
            const raf = requestAnimationFrame(() => setIsVisible(true));
            return () => cancelAnimationFrame(raf);
        }

        const node = ref.current;
        if (!node) return;

        // Immediately reveal if already above or inside the viewport on initial load
        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
            const raf = requestAnimationFrame(() => setIsVisible(true));
            return () => cancelAnimationFrame(raf);
        }

        if (!('IntersectionObserver' in window)) {
            setIsVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        if (once) observer.unobserve(entry.target);
                    } else if (!once) {
                        setIsVisible(false);
                    }
                });
            },
            {
                threshold,
                rootMargin: '0px 0px -40px 0px',
            }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, [threshold, once, immediate]);

    const inlineStyle = {
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        ...(distance !== undefined ? { '--sc-reveal-distance': `${distance}px` } : {}),
        ...style,
    };

    return (
        <Component
            ref={ref}
            style={inlineStyle}
            className={cn(
                'sc-reveal',
                `sc-reveal--${variant}`,
                isVisible && 'is-visible',
                className
            )}
            {...props}
        >
            {children}
        </Component>
    );
}

export function ScrollProgressBar() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const updateProgress = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
            setProgress(pct);
        };

        updateProgress();
        window.addEventListener('scroll', updateProgress, { passive: true });
        window.addEventListener('resize', updateProgress, { passive: true });
        return () => {
            window.removeEventListener('scroll', updateProgress);
            window.removeEventListener('resize', updateProgress);
        };
    }, []);

    return (
        <div
            className="fixed top-0 left-0 right-0 z-50 h-[3px] pointer-events-none bg-transparent"
            aria-hidden="true"
        >
            <div
                className="h-full origin-left transition-[width] duration-75 ease-out"
                style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #00A8A2 0%, #60349B 50%, #F28C28 100%)',
                }}
            />
        </div>
    );
}
