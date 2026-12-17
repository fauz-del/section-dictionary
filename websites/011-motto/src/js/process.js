import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initProcessSection() {
  const section = document.querySelector('.process-section');
  if (!section) return;

  const steps = section.querySelectorAll('.process-step');
  const doodles = section.querySelectorAll('.micro-doodle path');
  const counts = section.querySelectorAll('.count');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  doodles.forEach((path) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = reduce ? 0 : length;
  });

  if (reduce) {
    counts.forEach((el) => (el.textContent = Number(el.dataset.count).toLocaleString()));
    steps.forEach((s) => s.classList.add('is-hot'));
    return;
  }

  const mm = gsap.matchMedia();

  const ctx = gsap.context(() => {
    gsap
      .timeline({ scrollTrigger: { trigger: '.process-head', start: 'top 80%', once: true } })
      .from('.process-head .mono-tag', { y: 16, opacity: 0, duration: 0.7, ease: 'power3.out' })
      .from('.process-head .line-inner', { yPercent: 115, duration: 1, ease: 'power4.out', stagger: 0.12 }, '-=0.4')
      .from('.process-lede', { y: 22, opacity: 0, duration: 0.9, ease: 'power3.out' }, '-=0.6')
      .from('.process-facts > div', { y: 24, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }, '-=0.7');

    counts.forEach((el) => {
      const target = Number(el.dataset.count);
      const state = { val: 0 };
      gsap.to(state, {
        val: target,
        duration: 2.2,
        ease: 'power2.out',
        snap: { val: 1 },
        onUpdate: () => (el.textContent = state.val.toLocaleString()),
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });

    const tl = gsap.timeline({
      scrollTrigger: { trigger: '.process-grid', start: 'top 80%', once: true },
    });

    tl.from(steps, {
      y: 28,
      opacity: 0,
      duration: 0.75,
      stagger: 0.14,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    })
      .from(
        '.process-step .frame-box',
        { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.1, ease: 'power4.out', stagger: 0.14, clearProps: 'clipPath' },
        0.1
      )
      .from(
        '.process-step .frame-box img',
        { scale: 1.2, duration: 1.4, ease: 'power3.out', stagger: 0.14, clearProps: 'transform' },
        0.1
      )
      .to(doodles, { strokeDashoffset: 0, duration: 0.65, stagger: 0.16, ease: 'power2.out' }, '-=0.6');

    steps.forEach((step) => {
      ScrollTrigger.create({
        trigger: step,
        start: 'top 65%',
        onEnter: () => step.classList.add('is-hot'),
        onLeaveBack: () => step.classList.remove('is-hot'),
      });
    });

    gsap.from('.kiln-bar b', {
      scaleX: 0,
      duration: 2.2,
      ease: 'power2.out',
      scrollTrigger: { trigger: '.kiln-readout', start: 'top 90%', once: true },
    });

    gsap.from('.process-cta > *', {
      y: 22, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: '.process-cta', start: 'top 90%', once: true },
    });
  }, section);

  mm.add('(min-width: 961px)', () => {
    gsap.from('.heat-fill', {
      scaleX: 0,
      ease: 'none',
      scrollTrigger: { trigger: '.process-grid', start: 'top 75%', end: 'bottom 70%', scrub: 0.8 },
    });

    gsap.utils.toArray('.step-ghost').forEach((g, i) => {
      gsap.to(g, {
        y: i % 2 ? -28 : 28,
        ease: 'none',
        scrollTrigger: { trigger: '.process-grid', start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
    });
  });

  return { revert() { mm.revert(); ctx.revert(); } };
}