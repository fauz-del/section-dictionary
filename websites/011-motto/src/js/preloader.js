import gsap from "gsap";

export function initPreloader({ onReveal } = {}) {
  const preloader = document.getElementById("preloader");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!preloader || reduceMotion) {
    preloader?.remove();
    onReveal?.();
    return;
  }

  document.body.style.overflow = "hidden";

  const tl = gsap.timeline({
    onComplete: () => {
      document.body.style.overflow = "";
      preloader.remove();
    },
  });

  tl.to("#logo-clip-rect", {
    attr: { width: 420 },
    duration: 1.05,
    ease: "power2.inOut",
  })

    .to(
      ".preloader-logo-wrap",
      {
        y: -24,
        opacity: 0,
        duration: 0.45,
        ease: "power2.in",
      },
      "-=0.15"
    )

    .to(
      [".layer-5", ".layer-4", ".layer-3", ".layer-2", ".layer-1"],
      {
        scale: 1,
        duration: 1.0,
        stagger: 0.08,
        ease: "power3.inOut",
      },
      "-=0.3"
    )

    .call(() => onReveal?.(), null, "-=0.6");
}