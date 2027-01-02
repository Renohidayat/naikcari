import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasHomeMotion = Boolean(document.querySelector('[data-motion="home"]'));

if (!prefersReduced && !hasHomeMotion) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    const delay = Number(el.dataset.revealDelay ?? 0);
    gsap.from(el, {
      y: 24,
      opacity: 0,
      duration: 0.6,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true,
      },
    });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
}
