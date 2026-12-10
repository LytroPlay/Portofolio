import { useEffect } from "react";

export function useScrollMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let observer: IntersectionObserver | null = null;
    let rafId = 0;

    const counted = new WeakSet<HTMLElement>();
    const animateCount = (el: HTMLElement) => {
      if (counted.has(el)) return;
      counted.add(el);
      const target = Number(el.dataset.count || 0);
      const decimals = Number(el.dataset.decimals || 0);
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";
      const duration = 950;
      const start = performance.now();

      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 4);
        el.textContent = `${prefix}${(target * eased).toFixed(decimals)}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const revealElement = (el: HTMLElement, reduced: boolean) => {
      if (el.dataset.revealed === "true") return;
      el.dataset.revealed = "true";
      if (!reduced && el.hasAttribute("data-count")) {
        animateCount(el);
      }
      el.querySelectorAll<HTMLElement>("[data-count]").forEach((child) => {
        if (!reduced) animateCount(child);
      });
    };

    const checkViewportReveals = () => {
      const reduced = reducedQuery.matches;
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed='true'])").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96 && rect.bottom > -40) {
          revealElement(el, reduced);
          observer?.unobserve(el);
        }
      });
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        if (counted.has(el)) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96 && rect.bottom > 0) {
          if (!reduced) animateCount(el);
        }
      });
    };

    const runReveal = () => {
      observer?.disconnect();
      const reduced = reducedQuery.matches;
      root.dataset.motion = reduced ? "reduced" : "ready";

      const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
      const countEls = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));

      if (reduced) {
        revealEls.forEach((el) => {
          el.dataset.revealed = "true";
        });
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            revealElement(el, false);
            observer?.unobserve(el);
          });
        },
        { threshold: 0.01, rootMargin: "0px 0px -10px 0px" },
      );

      revealEls.forEach((el) => observer?.observe(el));
      countEls.forEach((el) => observer?.observe(el));
      checkViewportReveals();
    };

    const updateScrollVars = () => {
      rafId = 0;
      const y = window.scrollY;
      const scrollable = Math.max(root.scrollHeight - window.innerHeight, 1);
      const progress = Math.max(0, Math.min(1, y / scrollable));
      root.style.setProperty("--scroll-progress", progress.toFixed(4));

      checkViewportReveals();

      if (!reducedQuery.matches && window.innerWidth > 768) {
        document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < -160 || rect.top > window.innerHeight + 160) return;
          const speed = Number(el.dataset.parallax || 0.04);
          const delta = (rect.top + rect.height * 0.5 - window.innerHeight * 0.5) * -speed;
          const clamped = Math.max(-44, Math.min(44, delta));
          el.style.setProperty("--py", `${clamped.toFixed(1)}px`);
        });
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScrollVars);
    };

    runReveal();
    updateScrollVars();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    reducedQuery.addEventListener("change", runReveal);

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reducedQuery.removeEventListener("change", runReveal);
    };
  }, []);
}
