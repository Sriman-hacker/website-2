import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, useGSAP);
gsap.defaults({ ease: 'power3.out', duration: 0.75 });
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, useGSAP };

export const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isDesktopPointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches;

export const supportsWebGL2 = (() => {
  if (typeof document === 'undefined') return false;
  try {
    return !!document.createElement('canvas').getContext('webgl2');
  } catch {
    return false;
  }
})();

let lenisInstance: Lenis | null = null;

/** Smooth scrolling on desktop only — native scrolling on touch/mobile. */
export function initDesktopLenis(): () => void {
  if (prefersReducedMotion || !isDesktopPointer() || lenisInstance) return () => {};
  const lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
  lenisInstance = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
    lenisInstance = null;
  };
}

export function scrollToIdOrTop(target: string | number, immediate = false): void {
  if (typeof target === 'number') {
    if (lenisInstance) lenisInstance.scrollTo(target, { immediate, force: true });
    else window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' });
    return;
  }
  const el = document.getElementById(target);
  if (!el) return;
  if (lenisInstance) lenisInstance.scrollTo(el, { offset: -64, immediate, force: true });
  else el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' });
}

export function lockBody(locked: boolean): void {
  if (locked) lenisInstance?.stop();
  else lenisInstance?.start();
  document.documentElement.classList.toggle('is-locked', locked);
}
