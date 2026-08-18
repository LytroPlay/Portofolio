"use client";

import { useEffect } from "react";

export default function MotionController() {
  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reducedMotion.matches) {
      root.dataset.motion = "reduced";
      const nav = document.querySelector<HTMLElement>(".nav-shell");
      const updateNav = () => nav?.classList.toggle("is-scrolled", window.scrollY > 24);
      updateNav();
      window.addEventListener("scroll", updateNav, { passive: true });
      return () => {
        delete root.dataset.motion;
        window.removeEventListener("scroll", updateNav);
      };
    }

    root.dataset.motion = "ready";

    const revealElements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const parallaxElements = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const countElements = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    const counted = new WeakSet<HTMLElement>();

    const animateCount = (element: HTMLElement) => {
      if (counted.has(element)) return;
      counted.add(element);

      const target = Number(element.dataset.count ?? 0);
      const decimals = Number(element.dataset.decimals ?? 0);
      const prefix = element.dataset.prefix ?? "";
      const suffix = element.dataset.suffix ?? "";
      const duration = 1200;
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        element.textContent = `${prefix}${(target * eased).toFixed(decimals)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          element.classList.add("is-visible");
          if (element.matches("[data-count]")) animateCount(element);
          observer.unobserve(element);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -7%" },
    );

    revealElements.forEach((element) => observer.observe(element));
    countElements.forEach((element) => observer.observe(element));

    const nav = document.querySelector<HTMLElement>(".nav-shell");
    let frame = 0;

    const updateScroll = () => {
      frame = 0;
      const scrollable = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      root.style.setProperty("--page-progress", String(Math.min(window.scrollY / scrollable, 1)));
      nav?.classList.toggle("is-scrolled", window.scrollY > 24);

      parallaxElements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;
        const speed = Number(element.dataset.parallax ?? 0.05);
        const centerOffset = rect.top + rect.height / 2 - window.innerHeight / 2;
        const shift = Math.max(-46, Math.min(46, -centerOffset * speed));
        element.style.setProperty("--parallax-y", `${shift.toFixed(2)}px`);
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateScroll();

    const finePointer = window.matchMedia("(pointer: fine) and (min-width: 900px)");
    const heroVisual = document.querySelector<HTMLElement>(".hero-visual");
    const tiltElements = Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]"));
    const cleanups: Array<() => void> = [];

    if (finePointer.matches && heroVisual) {
      const moveHero = (event: PointerEvent) => {
        const rect = heroVisual.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        heroVisual.style.setProperty("--pointer-x", `${(x * 14).toFixed(2)}px`);
        heroVisual.style.setProperty("--pointer-y", `${(y * 10).toFixed(2)}px`);
        heroVisual.style.setProperty("--pointer-x-back", `${(-x * 5).toFixed(2)}px`);
        heroVisual.style.setProperty("--pointer-y-back", `${(-y * 4).toFixed(2)}px`);
        heroVisual.style.setProperty("--pointer-x-front", `${(x * 19).toFixed(2)}px`);
        heroVisual.style.setProperty("--pointer-y-front", `${(y * 14).toFixed(2)}px`);
        heroVisual.style.setProperty("--pointer-x-opposite", `${(-x * 12).toFixed(2)}px`);
        heroVisual.style.setProperty("--pointer-y-opposite", `${(-y * 9).toFixed(2)}px`);
        heroVisual.style.setProperty("--rotate-x", `${(-y * 2).toFixed(2)}deg`);
        heroVisual.style.setProperty("--rotate-y", `${(x * 2).toFixed(2)}deg`);
      };
      const resetHero = () => {
        heroVisual.style.setProperty("--pointer-x", "0px");
        heroVisual.style.setProperty("--pointer-y", "0px");
        heroVisual.style.setProperty("--pointer-x-back", "0px");
        heroVisual.style.setProperty("--pointer-y-back", "0px");
        heroVisual.style.setProperty("--pointer-x-front", "0px");
        heroVisual.style.setProperty("--pointer-y-front", "0px");
        heroVisual.style.setProperty("--pointer-x-opposite", "0px");
        heroVisual.style.setProperty("--pointer-y-opposite", "0px");
        heroVisual.style.setProperty("--rotate-x", "0deg");
        heroVisual.style.setProperty("--rotate-y", "0deg");
      };
      heroVisual.addEventListener("pointermove", moveHero);
      heroVisual.addEventListener("pointerleave", resetHero);
      cleanups.push(() => {
        heroVisual.removeEventListener("pointermove", moveHero);
        heroVisual.removeEventListener("pointerleave", resetHero);
      });

      tiltElements.forEach((element) => {
        const move = (event: PointerEvent) => {
          const rect = element.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width;
          const y = (event.clientY - rect.top) / rect.height;
          element.style.setProperty("--spot-x", `${(x * 100).toFixed(1)}%`);
          element.style.setProperty("--spot-y", `${(y * 100).toFixed(1)}%`);
          element.style.setProperty("--tilt-x", `${((0.5 - y) * 2.2).toFixed(2)}deg`);
          element.style.setProperty("--tilt-y", `${((x - 0.5) * 2.2).toFixed(2)}deg`);
        };
        const reset = () => {
          element.style.setProperty("--tilt-x", "0deg");
          element.style.setProperty("--tilt-y", "0deg");
        };
        element.addEventListener("pointermove", move);
        element.addEventListener("pointerleave", reset);
        cleanups.push(() => {
          element.removeEventListener("pointermove", move);
          element.removeEventListener("pointerleave", reset);
        });
      });
    }

    return () => {
      delete root.dataset.motion;
      root.style.removeProperty("--page-progress");
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return null;
}
