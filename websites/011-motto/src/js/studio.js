import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initStudioSection() {
  const section = document.querySelector("#studio");
  if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const frames = section.querySelectorAll(".vessel-frame");
  const images = section.querySelectorAll(".vessel-frame img");
  const header = section.querySelector(".studio-header-overlap");
  const sun = section.querySelector(".studio-sun");
  const lines = section.querySelectorAll(".studio-title .line-inner");
  const accent = section.querySelector(".studio-title .accent");

  const tl = gsap.timeline({
    scrollTrigger: { trigger: section, start: "top 75%", once: true },
  });

  tl.from(frames, {
      clipPath: "inset(100% 0% 0% 0%)",
      duration: 1.1,
      ease: "power4.inOut",
      stagger: 0.1,
      clearProps: "clipPath",
    })
    .from(images, { scale: 1.18, duration: 1.3, ease: "power3.out", stagger: 0.1 }, "<")
    .from(lines, { yPercent: 110, duration: 1, ease: "power4.out", stagger: 0.12 }, "-=0.9")
    .fromTo(accent, { "--underline": 0 }, { "--underline": 1, duration: 0.9, ease: "power3.inOut" }, "-=0.4")
    .from(".studio-header-overlap .mono-tag, .studio-header-overlap .btn-outline",
      { y: 20, opacity: 0, duration: 0.7, stagger: 0.15, ease: "power3.out" }, "-=0.7")
    .from(".studio-lede-box p", { y: 24, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }, "-=0.6")
    .from(".studio-stamp", { scale: 0, rotate: -90, duration: 1, ease: "back.out(1.6)" }, "-=0.5")
    .from(".gallery-piece figcaption, .gallery-note", { opacity: 0, y: 12, duration: 0.6, stagger: 0.08 }, "-=0.6");

  gsap.to(header, {
    yPercent: -18,
    ease: "none",
    scrollTrigger: { trigger: ".studio-stage", start: "top bottom", end: "bottom top", scrub: 1 },
  });

  if (sun) {
    gsap.to(sun, {
      yPercent: 40,
      scale: 1.1,
      ease: "none",
      scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1.2 },
    });
  }

  const mm = gsap.matchMedia();
  mm.add("(min-width: 961px)", () => {
    section.querySelectorAll(".gallery-piece[data-speed]").forEach((fig) => {
      gsap.to(fig, {
        y: parseFloat(fig.dataset.speed),
        ease: "none",
        scrollTrigger: { trigger: ".studio-stage", start: "top bottom", end: "bottom top", scrub: 1 },
      });
    });

    gsap.to(".studio-stamp", {
      y: -50,
      ease: "none",
      scrollTrigger: { trigger: ".studio-stage", start: "top bottom", end: "bottom top", scrub: 1.4 },
    });
  });
}