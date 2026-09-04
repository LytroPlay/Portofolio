(function () {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const nav = document.querySelector(".nav-shell");

  const updateNav = () => nav?.classList.toggle("is-scrolled", window.scrollY > 24);

  if (reducedMotion.matches) {
    root.dataset.motion = "reduced";
    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
    return;
  }

  root.dataset.motion = "ready";
  const revealElements = Array.from(document.querySelectorAll("[data-reveal]"));
  const parallaxElements = Array.from(document.querySelectorAll("[data-parallax]"));
  const countElements = Array.from(document.querySelectorAll("[data-count]"));
  const counted = new WeakSet();

  const animateCount = (element) => {
    if (counted.has(element)) return;
    counted.add(element);
    const target = Number(element.dataset.count || 0);
    const decimals = Number(element.dataset.decimals || 0);
    const prefix = element.dataset.prefix || "";
    const suffix = element.dataset.suffix || "";
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / 1200, 1);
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
        const element = entry.target;
        element.classList.add("is-visible");
        if (element.matches("[data-count]")) animateCount(element);
        observer.unobserve(element);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -7%" },
  );

  revealElements.forEach((element) => observer.observe(element));
  countElements.forEach((element) => observer.observe(element));

  let frame = 0;
  const updateScroll = () => {
    frame = 0;
    const scrollable = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    root.style.setProperty("--page-progress", String(Math.min(window.scrollY / scrollable, 1)));
    updateNav();
    parallaxElements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;
      const speed = Number(element.dataset.parallax || 0.05);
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

  if (window.matchMedia("(pointer: fine) and (min-width: 900px)").matches) {
    const heroVisual = document.querySelector(".hero-visual");
    if (heroVisual) {
      heroVisual.addEventListener("pointermove", (event) => {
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
      });
      heroVisual.addEventListener("pointerleave", () => {
        ["--pointer-x", "--pointer-y", "--pointer-x-back", "--pointer-y-back", "--pointer-x-front", "--pointer-y-front", "--pointer-x-opposite", "--pointer-y-opposite"].forEach((name) => heroVisual.style.setProperty(name, "0px"));
        heroVisual.style.setProperty("--rotate-x", "0deg");
        heroVisual.style.setProperty("--rotate-y", "0deg");
      });
    }

    document.querySelectorAll("[data-tilt]").forEach((element) => {
      element.addEventListener("pointermove", (event) => {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        element.style.setProperty("--spot-x", `${(x * 100).toFixed(1)}%`);
        element.style.setProperty("--spot-y", `${(y * 100).toFixed(1)}%`);
        element.style.setProperty("--tilt-x", `${((0.5 - y) * 2.2).toFixed(2)}deg`);
        element.style.setProperty("--tilt-y", `${((x - 0.5) * 2.2).toFixed(2)}deg`);
      });
      element.addEventListener("pointerleave", () => {
        element.style.setProperty("--tilt-x", "0deg");
        element.style.setProperty("--tilt-y", "0deg");
      });
    });
  }
})();
