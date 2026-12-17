import { gsap } from "gsap";

export function initHero() {
  const hero = document.querySelector("#hero");
  if (!hero) return null;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const AUTOPLAY_SECONDS = 6;

  const bgWrap = hero.querySelector(".hero-bg-wrap");
  const slides = [...hero.querySelectorAll(".hero-bg-img")];
  const thumbs = [...hero.querySelectorAll(".thumb-btn")];
  const switcher = hero.querySelector(".hero-switcher");
  const mainCard = hero.querySelector(".hero-card-main");
  const subCard = hero.querySelector(".hero-card-sub");
  const headline = hero.querySelector(".hero-card-main h1");
  const header = document.querySelector(".site-header");

  const headlineText = headline.textContent.trim();
  headline.setAttribute("aria-label", headlineText);
  headline.innerHTML = headlineText
    .split(/\s+/)
    .map(
      (word) =>
        `<span class="word-mask" aria-hidden="true"><span class="word-inner">${word}</span></span>`
    )
    .join(" ");
  const words = headline.querySelectorAll(".word-inner");

  thumbs.forEach((btn) => {
    const bar = document.createElement("span");
    bar.className = "thumb-progress";
    btn.appendChild(bar);
  });

  let current = 1;
  let progressTween = null;

  function goTo(n) {
    current = n;

    slides.forEach((img) => img.classList.toggle("active", Number(img.dataset.slide) === n));

    thumbs.forEach((btn) => {
      const isActive = Number(btn.dataset.target) === n;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    startProgress();
  }

  function nextSlide() {
    goTo(current >= slides.length ? 1 : current + 1);
  }

  function startProgress() {
    progressTween?.kill();
    gsap.set(".thumb-progress", { scaleX: 0 });

    if (reduceMotion) return;

    const bar = thumbs
      .find((b) => Number(b.dataset.target) === current)
      ?.querySelector(".thumb-progress");
    if (!bar) return;

    progressTween = gsap.to(bar, {
      scaleX: 1,
      duration: AUTOPLAY_SECONDS,
      ease: "none",
      onComplete: nextSlide,
    });
  }

  thumbs.forEach((btn) => {
    btn.addEventListener("click", () => goTo(Number(btn.dataset.target)));
  });

  switcher.addEventListener("mouseenter", () => progressTween?.pause());
  switcher.addEventListener("mouseleave", () => progressTween?.resume());
  switcher.addEventListener("focusin", () => progressTween?.pause());
  switcher.addEventListener("focusout", () => progressTween?.resume());
  document.addEventListener("visibilitychange", () => {
    if (!progressTween) return;
    document.hidden ? progressTween.pause() : progressTween.resume();
  });

  function initParallax() {
    if (reduceMotion || !window.matchMedia("(hover: hover) and (min-width: 961px)").matches) return;

    const bgX = gsap.quickTo(bgWrap, "x", { duration: 1.2, ease: "power3.out" });
    const bgY = gsap.quickTo(bgWrap, "y", { duration: 1.2, ease: "power3.out" });
    const cardX = gsap.quickTo(mainCard, "x", { duration: 1.4, ease: "power3.out" });
    const cardY = gsap.quickTo(mainCard, "y", { duration: 1.4, ease: "power3.out" });

    hero.addEventListener("mousemove", (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      bgX(nx * -24);
      bgY(ny * -16);
      cardX(nx * 8);
      cardY(ny * 6);
    });
  }

  gsap.set(bgWrap, { scale: 1.06 });

  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: "power3.out" },
    onComplete: () => {
      initParallax();
      goTo(1);
    },
  });

  tl.from(bgWrap, { scale: 1.2, duration: 1.8, ease: "power2.out" }, 0)
    .from(header, { yPercent: -100, opacity: 0, duration: 0.9, clearProps: "transform,opacity" }, 0.2)
    .from(mainCard.querySelector(".mono-tag"), { y: 16, opacity: 0, duration: 0.7 }, 0.5)
    .from(words, { yPercent: 110, duration: 1, stagger: 0.08 }, 0.6)
    .from(
      mainCard.querySelectorAll("p, .btn-primary"),
      { y: 24, opacity: 0, duration: 0.8, stagger: 0.12, clearProps: "transform,opacity" },
      1.1
    )
    .from(
      subCard,
      { x: -40, y: 30, opacity: 0, duration: 1, clearProps: "transform,opacity" },
      1.2
    )
    .from(
      thumbs,
      { y: 30, opacity: 0, duration: 0.8, stagger: 0.1, clearProps: "transform,opacity" },
      1.4
    );

  return {
    play() {
      if (reduceMotion) {
        initParallax();
        goTo(1);
        return;
      }
      tl.play();
    },
  };
}