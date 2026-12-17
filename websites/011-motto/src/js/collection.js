import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initCollectionSection() {
  const section = document.querySelector('.collection-section');
  if (!section) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cards = section.querySelectorAll('.product-card');
  const cartEl = document.getElementById('cart-count');
  let cartCount = Number(cartEl?.textContent || 0);

  section.querySelectorAll('.quick-add-link').forEach((btn) => {
    btn.dataset.label = btn.textContent;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      cartCount += 1;
      if (cartEl) {
        cartEl.textContent = cartCount;
        if (!reduce) gsap.fromTo(cartEl, { scale: 1.7 }, { scale: 1, duration: 0.6, ease: 'back.out(3)' });
      }

      btn.textContent = 'Added ✓';
      btn.classList.add('is-added');
      clearTimeout(btn._t);
      btn._t = setTimeout(() => {
        btn.textContent = btn.dataset.label;
        btn.classList.remove('is-added');
      }, 1200);

      if (!reduce) {
        const r = btn.getBoundingClientRect();
        const plus = document.createElement('span');
        plus.className = 'add-float';
        plus.textContent = '+1';
        plus.style.left = `${r.left + r.width / 2}px`;
        plus.style.top = `${r.top}px`;
        document.body.appendChild(plus);
        gsap.to(plus, {
          y: -46, opacity: 0, duration: 0.9, ease: 'power2.out',
          onComplete: () => plus.remove(),
        });
      }
    });
  });

  const doodlePaths = [...cards].map((c) => c.querySelector('.hover-doodle path')).filter(Boolean);
  doodlePaths.forEach((p) => {
    const len = p.getTotalLength();
    p.style.strokeDasharray = len;
    p.style.strokeDashoffset = reduce ? 0 : len;
  });

  if (reduce) return;

  const mm = gsap.matchMedia();

  const ctx = gsap.context(() => {
    gsap
      .timeline({ scrollTrigger: { trigger: '.section-header-center', start: 'top 80%', once: true } })
      .from('.section-header-center .mono-tag', { y: 16, opacity: 0, duration: 0.7, ease: 'power3.out' })
      .from('.section-header-center .line-inner', { yPercent: 115, duration: 1, ease: 'power4.out', stagger: 0.12 }, '-=0.4')
      .from('.collection-lede, .drop-pill', { y: 20, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out' }, '-=0.5');

    cards.forEach((card) => {
      const frame = card.querySelector('.frame-box, .frame-circle');
      const img = card.querySelector('img');
      const meta = card.querySelector('.product-meta');
      const isCircle = frame.classList.contains('frame-circle');

      gsap
        .timeline({ scrollTrigger: { trigger: card, start: 'top 88%', once: true } })
        .from(frame, {
          clipPath: isCircle ? 'circle(0% at 50% 50%)' : 'inset(100% 0% 0% 0%)',
          duration: 1.2,
          ease: 'power4.out',
          clearProps: 'clipPath',
        })
    
        .from(img, { scale: 1.22, duration: 1.5, ease: 'power3.out', clearProps: 'transform' }, 0)
        .from(meta, { y: 16, opacity: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity' }, 0.5);
    });

    gsap.from('.note-top > *', {
      y: 22, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: '.note-top', start: 'top 85%', once: true },
    });

    gsap
      .timeline({ scrollTrigger: { trigger: '.collection-callout', start: 'top 80%', once: true } })
      .from('.collection-callout h3', { y: 28, opacity: 0, duration: 0.9, ease: 'power3.out' })
      .from('.collection-callout > p', { y: 22, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
      .from('.callout-points li', { x: -20, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, '-=0.5')
      .from('.collection-callout .btn-primary', { y: 16, opacity: 0, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity' }, '-=0.3')
      .from('.drop-stamp', { scale: 0, rotation: -120, duration: 1, ease: 'back.out(1.6)' }, 0.2);

    gsap.from('.collection-promise li', {
      y: 26, opacity: 0, duration: 0.8, stagger: 0.14, ease: 'power3.out',
      scrollTrigger: { trigger: '.collection-promise', start: 'top 88%', once: true },
    });

    gsap.to('.collection-ghost', {
      yPercent: 22, rotation: 4, ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
    });
  }, section);

  mm.add('(min-width: 961px)', () => {
    cards.forEach((card) => {
      const speed = parseFloat(card.dataset.speed || 0);
      if (!speed) return;
      gsap.to(card, {
        y: speed, ease: 'none',
        scrollTrigger: { trigger: '.scattered-grid', start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
    });
  });

  mm.add('(hover: hover) and (pointer: fine)', () => {
    const bubble = section.querySelector('.cursor-view');
    gsap.set(bubble, { xPercent: -50, yPercent: -50, scale: 0 });
    const qx = gsap.quickTo(bubble, 'x', { duration: 0.45, ease: 'power3' });
    const qy = gsap.quickTo(bubble, 'y', { duration: 0.45, ease: 'power3' });
    const show = () => gsap.to(bubble, { scale: 1, duration: 0.4, ease: 'back.out(2)', overwrite: 'auto' });
    const hide = () => gsap.to(bubble, { scale: 0, duration: 0.3, ease: 'power2.in', overwrite: 'auto' });

    const cleanups = [];
    cards.forEach((card) => {
      const path = card.querySelector('.hover-doodle path');
      const len = path ? path.getTotalLength() : 0;
      const btn = card.querySelector('.quick-add-link');

      const enter = () => {
        show();
        if (path) gsap.to(path, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' });
      };
      const leave = () => {
        hide();
        if (path) gsap.to(path, { strokeDashoffset: len, duration: 0.35, ease: 'power2.in' });
      };
      const move = (e) => { qx(e.clientX); qy(e.clientY); };

      card.addEventListener('mouseenter', enter);
      card.addEventListener('mouseleave', leave);
      card.addEventListener('mousemove', move);
      // hide the bubble while the pointer is on the Add button
      btn?.addEventListener('mouseenter', hide);
      btn?.addEventListener('mouseleave', show);

      cleanups.push(() => {
        card.removeEventListener('mouseenter', enter);
        card.removeEventListener('mouseleave', leave);
        card.removeEventListener('mousemove', move);
        btn?.removeEventListener('mouseenter', hide);
        btn?.removeEventListener('mouseleave', show);
      });
    });
    return () => cleanups.forEach((fn) => fn());
  });

  return { revert() { mm.revert(); ctx.revert(); } };
}