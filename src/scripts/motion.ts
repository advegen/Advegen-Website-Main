import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const REVEAL_TARGETS = [
  'main > section',
  'main > article',
  '.svc-row',
  '.ondemand',
  '.demand-quote',
  '.roadmap-stop',
  '.list-row',
  '.team-card',
  '.reason-card',
  '.fit-card',
  '.resource-card',
  '.partner-row',
  '.status-tile',
  '.project-scroll',
  '.offer-card',
  '.offer-strip',
  '.timeline-step',
  '.landing-page .landing-hero',
  '.landing-page .landing-strip',
  '.landing-page .landing-manifesto',
  '.landing-page .landing-section',
  '.landing-page .landing-works',
  '.landing-page .landing-testimonials',
  '.landing-page .landing-work-tile',
  '.landing-page .landing-timeline-step',
  '.landing-page .landing-faq-item',
  '.landing-page .fatima-hero-frame',
  '.landing-page .fatima-card',
  '.landing-page .fatima-row',
  '.landing-page .fatima-cta-card',
].join(',');

let observer: IntersectionObserver | null = null;
let lenis: Lenis | null = null;
let rafCallback: ((time: number) => void) | null = null;

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function revealNow(element: HTMLElement): void {
  element.setAttribute('data-reveal-visible', '');
}

function initSmoothScroll(): void {
  if (prefersReducedMotion()) return;
  lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });
  lenis.on('scroll', ScrollTrigger.update);
  rafCallback = (time: number) => {
    lenis?.raf(time * 1000);
  };
  gsap.ticker.add(rafCallback);
  gsap.ticker.lagSmoothing(0);
}

function initReveal(): void {
  const candidates = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_TARGETS));
  const elements = candidates.filter(
    (element) => !candidates.some((other) => other !== element && element.contains(other)),
  );
  if (elements.length === 0) return;

  if (prefersReducedMotion()) {
    document.documentElement.classList.remove('motion-ready');
    return;
  }

  document.documentElement.classList.add('motion-ready');
  if (!('IntersectionObserver' in window)) {
    for (const element of elements) revealNow(element);
    return;
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        revealNow(element);
        observer?.unobserve(element);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );

  elements.forEach((element, index) => {
    if (!element.hasAttribute('data-reveal')) element.setAttribute('data-reveal', '');
    element.style.setProperty('--reveal-order', String(index % 4));
    observer?.observe(element);
  });
}

function cleanupMotion(): void {
  observer?.disconnect();
  observer = null;
  if (rafCallback) {
    gsap.ticker.remove(rafCallback);
    rafCallback = null;
  }
  lenis?.destroy();
  lenis = null;
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  document.documentElement.classList.remove('motion-ready');
  for (const element of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
    element.removeAttribute('data-reveal');
    element.removeAttribute('data-reveal-visible');
    element.style.removeProperty('--reveal-order');
  }
}

function initMotion(): void {
  cleanupMotion();
  initSmoothScroll();
  initReveal();
}

document.addEventListener('astro:page-load', initMotion);
document.addEventListener('astro:before-swap', cleanupMotion);
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMotion, { once: true });
} else {
  initMotion();
}
