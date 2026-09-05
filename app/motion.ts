const clamp = (value: number) => Math.max(0, Math.min(1, value));
const range = (value: number, start: number, end: number) => clamp((value - start) / (end - start));
const ease = (value: number) => value * value * (3 - 2 * value);

/** Shared by the React preview and the standalone GitHub Pages build. */
export function initMotion() {
  const root = document.documentElement;
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  let dispose: (() => void) | undefined;

  function setup() {
    dispose?.();
    const reduced = preference.matches;
    root.dataset.motion = reduced ? "reduced" : "ready";
    const nav = document.querySelector<HTMLElement>(".nav-shell");
    const story = document.querySelector<HTMLElement>(".opening-story");
    const intro = document.querySelector<HTMLElement>(".intro-panel");
    const hero = document.querySelector<HTMLElement>(".hero-stage");
    const visual = document.querySelector<HTMLElement>(".hero-visual");
    const reveal = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const parallax = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav-links a[href^='#']"));
    const sections = navLinks.map((link) => document.querySelector<HTMLElement>(link.hash));
    const process = document.querySelector<HTMLElement>(".process-strip");
    const cleanups: Array<() => void> = [];
    const countFrames = new Set<number>();
    let frame = 0;
    let pinned = false;
    let storyTop = 0;
    let travel = 1;

    const measure = () => {
      pinned = !reduced && window.innerWidth > 760 && window.innerHeight >= 660;
      if (story) {
        if (reduced) delete story.dataset.opening;
        else story.dataset.opening = pinned ? "pinned" : "flow";
        storyTop = story.getBoundingClientRect().top + window.scrollY;
        travel = pinned ? Math.max(1, story.offsetHeight - window.innerHeight) : window.innerHeight;
      }
    };

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const height = window.innerHeight;
      const scrollable = Math.max(root.scrollHeight - height, 1);
      const progress = clamp((y - storyTop) / travel);
      const exit = ease(range(progress, .03, .58));
      const enter = ease(range(progress, .36, .90));
      const parallaxShifts = !reduced && window.innerWidth > 760 ? parallax.map((element) => {
        const rect = element.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > height + 120) return null;
        const shift = -(rect.top + rect.height / 2 - height / 2) * Number(element.dataset.parallax || .025);
        return { element, shift: Math.max(-36, Math.min(36, shift)) };
      }) : [];
      let active = -1;
      sections.forEach((section, index) => { if (section && section.getBoundingClientRect().top <= height * .4) active = index; });
      const processTop = process?.getBoundingClientRect().top ?? height;

      root.style.setProperty("--page-progress", String(clamp(y / scrollable)));
      nav?.classList.toggle("is-scrolled", y > 32);
      if (story && !reduced) {
        const spread = pinned ? 180 : 55;
        story.style.setProperty("--name-left", `${-exit * spread}px`);
        story.style.setProperty("--name-right", `${exit * spread}px`);
        story.style.setProperty("--name-rise", `${-exit * 40}px`);
        story.style.setProperty("--name-opacity", String(1 - ease(range(progress, .23, .52))));
        story.style.setProperty("--detail-opacity", String(1 - ease(range(progress, .02, .30))));
        story.style.setProperty("--orbit-turn", `${exit * 12}deg`);
        story.style.setProperty("--orbit-scale", String(1 + exit * .25));
        story.style.setProperty("--atmosphere-opacity", String(1 - enter));
        story.style.setProperty("--hero-opacity", String(ease(range(progress, .35, .57))));
        story.style.setProperty("--hero-lift", `${(1 - enter) * 80}px`);
        story.style.setProperty("--hero-scale", String(.94 + enter * .06));
        story.style.setProperty("--hero-inset-y", `${(1 - enter) * 24}%`);
        story.style.setProperty("--hero-inset-x", `${(1 - enter) * 14}%`);
        story.style.setProperty("--hero-radius", `${(1 - enter) * 100}px`);
      }
      if (hero) hero.inert = pinned && progress < .55;
      if (intro) intro.inert = pinned && progress >= .55;
      parallaxShifts.forEach((entry) => entry?.element.style.setProperty("--parallax-y", `${entry.shift.toFixed(2)}px`));
      process?.style.setProperty("--section-progress", reduced ? "1" : String(clamp((height * .9 - processTop) / (height * .45))));
      navLinks.forEach((link, index) => {
        if (index === active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onResize = () => { measure(); onScroll(); };
    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    const resizeObserver = new ResizeObserver(onScroll);
    resizeObserver.observe(document.body);

    const counted = new WeakSet<HTMLElement>();
    const schedule = (callback: FrameRequestCallback) => {
      const id = requestAnimationFrame((now) => { countFrames.delete(id); callback(now); });
      countFrames.add(id);
    };
    const count = (element: HTMLElement) => {
      if (counted.has(element) || reduced) return;
      counted.add(element);
      const target = Number(element.dataset.count || 0);
      const decimals = Number(element.dataset.decimals || 0);
      const start = performance.now();
      const tick = (now: number) => {
        const progress = clamp((now - start) / 1000);
        element.textContent = `${element.dataset.prefix || ""}${(target * (1 - (1 - progress) ** 4)).toFixed(decimals)}${element.dataset.suffix || ""}`;
        if (progress < 1) schedule(tick);
      };
      schedule(tick);
    };
    // A small threshold also reveals elements taller than the viewport.
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        element.classList.add("is-visible");
        if (element.hasAttribute("data-count")) count(element);
        observer.unobserve(element);
      });
    }, { threshold: .06, rootMargin: "0px 0px -20px" });
    [...reveal, ...counters].forEach((element) => {
      if (reduced) element.classList.add("is-visible");
      else observer.observe(element);
    });

    const goHome = (event: Event) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href="#home"]');
      if (!link || !hero) return;
      event.preventDefault();
      const top = pinned ? storyTop + travel : hero.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: reduced ? "instant" : "smooth" });
      history.replaceState(null, "", "#home");
    };
    document.addEventListener("click", goHome);
    if (location.hash === "#home" && hero) {
      window.scrollTo({ top: pinned ? storyTop + travel : hero.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
      update();
    }

    if (!reduced && window.matchMedia("(pointer: fine)").matches) {
      const listenToPointer = (element: HTMLElement, move: (event: PointerEvent) => void, reset: () => void) => {
        element.addEventListener("pointermove", move);
        element.addEventListener("pointerleave", reset);
        cleanups.push(() => { element.removeEventListener("pointermove", move); element.removeEventListener("pointerleave", reset); reset(); });
      };
      if (visual) {
        const properties = ["--pointer-x", "--pointer-y", "--pointer-x-back", "--pointer-y-back", "--pointer-x-front", "--pointer-y-front", "--pointer-x-opposite", "--pointer-y-opposite"];
        listenToPointer(visual, (event) => {
          if (window.innerWidth <= 760) return;
          const rect = visual.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - .5;
          const y = (event.clientY - rect.top) / rect.height - .5;
          const values = [x * 12, y * 8, -x * 5, -y * 4, x * 17, y * 12, -x * 10, -y * 8];
          properties.forEach((property, index) => visual.style.setProperty(property, `${values[index].toFixed(2)}px`));
        }, () => properties.forEach((property) => visual.style.removeProperty(property)));
      }
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((element) => {
        listenToPointer(element, (event) => {
          if (window.innerWidth <= 760) return;
          const rect = element.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width;
          const y = (event.clientY - rect.top) / rect.height;
          element.style.setProperty("--spot-x", `${x * 100}%`);
          element.style.setProperty("--spot-y", `${y * 100}%`);
          element.style.setProperty("--tilt-x", `${(.5 - y) * 1.5}deg`);
          element.style.setProperty("--tilt-y", `${(x - .5) * 1.5}deg`);
        }, () => { element.style.setProperty("--tilt-x", "0deg"); element.style.setProperty("--tilt-y", "0deg"); });
      });
    }

    dispose = () => {
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("click", goHome);
      cancelAnimationFrame(frame);
      countFrames.forEach(cancelAnimationFrame);
      cleanups.forEach((cleanup) => cleanup());
      if (story) { delete story.dataset.opening; story.removeAttribute("style"); }
      if (hero) hero.inert = false;
      if (intro) intro.inert = false;
      parallax.forEach((element) => element.style.removeProperty("--parallax-y"));
      counters.forEach((element) => { element.textContent = `${element.dataset.prefix || ""}${Number(element.dataset.count).toFixed(Number(element.dataset.decimals || 0))}${element.dataset.suffix || ""}`; });
    };
  }
  setup();
  preference.addEventListener("change", setup);
  return () => { dispose?.(); preference.removeEventListener("change", setup); delete root.dataset.motion; };
}
