import { useRef } from 'react';
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/motion';

export function JournalCount({
  value,
  delay = 0,
  trigger = false,
}: {
  value: number;
  delay?: number;
  trigger?: boolean;
}) {
  const numRef = useRef<HTMLSpanElement>(null);
  const wrapRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion || !numRef.current) return;
      const el = numRef.current;
      if (!trigger) {
        el.textContent = '0';
        return;
      }
      const state = { v: 0 };
      el.textContent = '0';
      const tween = gsap.to(state, {
        v: value,
        duration: 1.4,
        delay,
        ease: 'power3.out',
        onUpdate: () => {
          el.textContent = String(Math.round(state.v));
        },
        onComplete: () => {
          el.textContent = String(value);
        },
      });
      return () => {
        tween.kill();
      };
    },
    { scope: wrapRef, dependencies: [value, delay, trigger] }
  );

  return (
    <span ref={wrapRef} className="rw-stat__num" aria-label={`${value}+`}>
      <span ref={numRef} aria-hidden="true">
        {prefersReducedMotion ? value : 0}
      </span>
      <span className="rw-stat__plus" aria-hidden="true">
        +
      </span>
    </span>
  );
}
