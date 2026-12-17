import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initWorkshopsSection() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const section = document.querySelector('.workshops-section');

  if (section && !prefersReducedMotion) {
    gsap.from('.workshop-card', {
      y: 24,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.workshop-cards',
        start: 'top 82%',
        once: true,
      },
    });
  }

  document.querySelectorAll('.book-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const booked = btn.classList.toggle('is-booked');
      btn.textContent = booked ? 'Reserved ✓' : 'Book';
    });
  });

  const form = document.getElementById('newsletter-form');
  const feedback = document.getElementById('newsletter-feedback');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    if (feedback) {
      feedback.textContent = `Welcome to MOTTA — updates will be sent to ${input.value}.`;
    }
    form.reset();
  });

  const footer = document.querySelector('.site-footer');
  const wordmark = document.querySelector('.footer-wordmark');

  if (footer && wordmark && !prefersReducedMotion) {
    gsap.from(wordmark, {
      yPercent: 65,
      ease: 'none',
      scrollTrigger: {
        trigger: footer,
        start: 'top 85%',
        end: 'bottom bottom',
        scrub: 1,
      },
    });
  }
}