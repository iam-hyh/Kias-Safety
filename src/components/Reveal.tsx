import React, { useEffect, useRef, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setReduced(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  return reduced;
}

function useScrollReveal(delayMs = 0) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState<boolean>(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    // Immediately reveal if already within initial viewport
    const rect = node.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) {
      setVisible(true);
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.06,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    observer.observe(node);

    // Safety fallback so content is never permanently hidden on unusual viewports
    const safetyTimer = window.setTimeout(() => {
      if (node.getBoundingClientRect().top < window.innerHeight + 120) {
        setVisible(true);
      }
    }, 1200 + delayMs);

    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, [reducedMotion, delayMs]);

  return { ref, visible, reducedMotion };
}

interface RevealBlockProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
  const { ref, visible, reducedMotion } = useScrollReveal(delay);

  return (
    <div
      ref={ref}
      className={className}
      style={
        reducedMotion
          ? undefined
          : {
              opacity: visible ? 1 : 0,
              transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 22px, 0)',
              transitionProperty: 'opacity, transform',
              transitionDuration: '680ms',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: `${delay}ms`,
            }
      }
    >
      {children}
    </div>
  );
};

interface TextRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
  const { ref, visible, reducedMotion } = useScrollReveal(delay);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        style={
          reducedMotion
            ? undefined
            : {
                opacity: visible ? 1 : 0,
                transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 105%, 0)',
                transitionProperty: 'opacity, transform',
                transitionDuration: '720ms',
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                transitionDelay: `${delay}ms`,
              }
        }
      >
        {children}
      </div>
    </div>
  );
};
