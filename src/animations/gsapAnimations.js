import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// Heavy 3D frames must not freeze UI animation timelines.
gsap.ticker.lagSmoothing(0);

// Shared cinematic easing — slow in, long settle.
export const EASE = 'power3.out';

// Foundation helpers; page-level choreography builds on these.
export const fadeUp = (targets, vars = {}) =>
  gsap.fromTo(
    targets,
    { y: 40, opacity: 0 },
    { y: 0, opacity: 1, duration: 1.2, ease: EASE, stagger: 0.12, ...vars }
  );

export const revealOnScroll = (targets, vars = {}) =>
  gsap.fromTo(
    targets,
    { y: 60, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1.4,
      ease: EASE,
      stagger: 0.15,
      scrollTrigger: { trigger: targets, start: 'top 85%' },
      ...vars,
    }
  );

export { gsap, ScrollTrigger };

// Respect users who prefer reduced motion: animations settle instantly.
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const motionDuration = (seconds) => (prefersReducedMotion() ? 0 : seconds);
