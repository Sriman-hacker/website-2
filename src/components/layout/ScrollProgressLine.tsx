import { useRef } from 'react';
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/motion';

export function ScrollProgressLine() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      if (prefersReducedMotion) {
        ref.current.style.transform = 'scaleX(0)';
        return;
      }
      gsap.fromTo(
        ref.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            start: 0,
            end: 'max',
            scrub: 0.25,
          },
        }
      );
    },
    { scope: ref }
  );

  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
}
