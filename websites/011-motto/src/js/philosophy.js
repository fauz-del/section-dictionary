import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initPhilosophySection() {
  const section = document.querySelector('.philosophy-section');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!section || reduceMotion) return;

  const mm = gsap.matchMedia();

  const ctx = gsap.context(() => {
    const tall = section.querySelector('.philosophy-tall');
    const media = section.querySelector('.tall-media');
    const right = section.querySelector('.philosophy-right');

    const kanji = section.querySelector('.kanji-vertical');
    if (kanji) {
      const text = kanji.textContent.trim();
      kanji.innerHTML = [...text]
        .map((c) => `<span class="kanji-char" aria-hidden="true">${c}</span>`)
        .join('');
      const chars = kanji.querySelectorAll('.kanji-char');

      gsap
        .timeline({ scrollTrigger: { trigger: section, start: 'top 75%', once: true } })
        .from(chars, {
          y: -60,
          scaleY: 1.3,
          rotation: -4,
          opacity: 0,
          filter: 'blur(12px)',
          duration: 1.2,
          ease: 'power3.out',
          stagger: 0.24,
          clearProps: 'filter',
        })
        .from('.vertical-sub', { y: 24, opacity: 0, duration: 1, ease: 'power3.out' }, '-=0.8')
        .add(() => {
          gsap.to(chars, {
            y: 6,
            duration: 3.2,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            stagger: 0.45,
          });
        });
    }

    section.querySelectorAll('.frame-box').forEach((frame) => {
      const isGlaze = frame.classList.contains('glaze-frame');
      gsap.from(frame, {
        clipPath: isGlaze ? 'circle(0% at 50% 50%)' : 'inset(100% 0% 0% 0%)',
        duration: isGlaze ? 1.5 : 1.3,
        ease: isGlaze ? 'power3.inOut' : 'power4.out',
        clearProps: 'clipPath',
        scrollTrigger: { trigger: frame, start: 'top 85%', once: true },
      });
    });

    section.querySelectorAll('.philosophy-parallax-img').forEach((img, i) => {
      const frame = img.closest('.frame-box');
      const shift = i % 2 === 0 ? 6 : -6;
      gsap.fromTo(
        img,
        { scale: 1.16, yPercent: -shift },
        {
          scale: 1.16,
          yPercent: shift,
          ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );
    });

    gsap.fromTo(
      '.frame-offset',
      { x: -18, y: -18 },
      {
        x: 0,
        y: 0,
        ease: 'none',
        scrollTrigger: { trigger: tall, start: 'top 80%', end: 'center 40%', scrub: 0.8 },
      }
    );

    gsap
      .timeline({ scrollTrigger: { trigger: media, start: 'top 45%', once: true } })
      .from('.hanko', {
        scale: 2.4,
        opacity: 0,
        rotation: -18,
        duration: 0.45,
        ease: 'power4.in',
      })
      .to(media, { y: 5, duration: 0.07, yoyo: true, repeat: 3, ease: 'none' })
      .from('.plate-tag', { opacity: 0, x: -12, duration: 0.6, ease: 'power3.out' }, '-=0.2');

    const ensoSvg = section.querySelector('.enso');
    const ensoPath = section.querySelector('.enso path');
    const dot = section.querySelector('.enso-dot');
    if (ensoSvg && ensoPath && tall) {
      const len = ensoPath.getTotalLength();
      gsap.set(dot, { opacity: 0 });

      gsap.fromTo(
        ensoPath,
        { strokeDasharray: 1, strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: tall,
            start: 'top 80%',
            end: 'bottom 55%',
            scrub: 0.6,
            onUpdate(self) {
              const p = self.progress;
              const pt = ensoPath.getPointAtLength(len * p);
              dot.setAttribute('cx', pt.x);
              dot.setAttribute('cy', pt.y);
              dot.style.opacity = p > 0.02 ? 1 : 0;
            },
          },
        }
      );

      gsap.fromTo(
        ensoSvg,
        { rotation: -22 },
        {
          rotation: 14,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1 },
        }
      );
    }

    gsap
      .timeline({ scrollTrigger: { trigger: right, start: 'top 80%', once: true } })
      .from('.philosophy-eyebrow', { y: 16, opacity: 0, duration: 0.7, ease: 'power3.out' })
      .from(
        '.philosophy-right .section-title .line-inner',
        { yPercent: 115, duration: 1, ease: 'power4.out', stagger: 0.12 },
        '-=0.4'
      )
      .from(
        '.philosophy-right > .studio-caption',
        { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.14, clearProps: 'transform,opacity' },
        '-=0.5'
      );

    section.querySelectorAll('.principle').forEach((row) => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: row, start: 'top 90%', once: true },
      });
      tl.fromTo(row, { '--rule': 0 }, { '--rule': 1, duration: 1, ease: 'power3.inOut' })
        .from(row.children, { y: 20, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, 0.1);
    });

    gsap.from('.philosophy-right > .btn-outline', {
      y: 20,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: '.principles', start: 'bottom 92%', once: true },
    });

    gsap.from('.kanji-footnote', {
      y: 12,
      opacity: 0,
      duration: 0.9,
      delay: 0.3,
      ease: 'power3.out',
      scrollTrigger: { trigger: tall, start: 'top 75%', once: true },
    });
  }, section);

  mm.add('(min-width: 900px)', () => {
    gsap.to('.philosophy-watermark', {
      yPercent: -14,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
    });
    gsap.to('.kanji-column', {
      y: 60,
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1 },
    });
  });

  mm.add('(min-width: 900px) and (hover: hover) and (pointer: fine)', () => {
    const media = section.querySelector('.tall-media');
    if (!media) return;

    gsap.set(media, { transformPerspective: 900 });
    const rx = gsap.quickTo(media, 'rotationX', { duration: 0.8, ease: 'power3' });
    const ry = gsap.quickTo(media, 'rotationY', { duration: 0.8, ease: 'power3' });

    const move = (e) => {
      const r = media.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      ry(px * 7);
      rx(-py * 7);
    };
    const leave = () => { rx(0); ry(0); };

    media.addEventListener('mousemove', move);
    media.addEventListener('mouseleave', leave);
    return () => {
      media.removeEventListener('mousemove', move);
      media.removeEventListener('mouseleave', leave);
    };
  });

  return {
    revert() {
      mm.revert();
      ctx.revert();
    },
  };
}