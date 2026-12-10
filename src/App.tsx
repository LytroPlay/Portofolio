import { useCallback, useEffect, useRef, useState } from "react";
import type Lenis from "lenis";
import { ArchiveVault } from "./components/ArchiveVault";
import { BatikShowcase } from "./components/BatikShowcase";
import { CustomCursor } from "./components/CustomCursor";
import { HeroVision } from "./components/HeroVision";
import { IronManIntro } from "./components/IronManIntro";
import { ManifestoAndExperience } from "./components/ManifestoAndExperience";
import { MarqueeStrip } from "./components/MarqueeStrip";
import { MegaFooter } from "./components/MegaFooter";
import { Navbar } from "./components/Navbar";
import { OffGridGallery } from "./components/OffGridGallery";
import { SelectedSystems } from "./components/SelectedSystems";
import { content, type Lang } from "./data/content";
import { useScrollMotion } from "./lib/useReveal";

export function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [inIntro, setInIntro] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useScrollMotion();

  // Restore preferred language after hydration (keeps SSR HTML deterministic in English).
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem("ma-portfolio-lang");
        if (saved === "en" || saved === "id") setLang(saved);
      } catch {
        // Ignore storage errors
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem("ma-portfolio-lang", lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  // Inertial smooth scrolling (Lenis) — respects prefers-reduced-motion.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let raf = 0;
    let instance: Lenis | null = null;
    let cancelled = false;

    import("lenis").then(({ default: LenisLib }) => {
      if (cancelled) return;
      instance = new LenisLib({
        duration: 1.12,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      lenisRef.current = instance;

      const loop = (time: number) => {
        instance?.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      instance?.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const target = id === "top" ? 0 : document.getElementById(id);
    const offset = id === "top" || id === "hero" ? 0 : -78;
    if (lenisRef.current) {
      if (target === 0) {
        lenisRef.current.scrollTo(0, { duration: 1.1 });
      } else if (target) {
        lenisRef.current.scrollTo(target, { offset, duration: 1.15 });
      }
      return;
    }

    if (target === 0) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  const copy = content[lang];

  return (
    <>
      <CustomCursor />

      <a className="skip-link" href="#work">
        {copy.skipLink}
      </a>

      <div className="scroll-rail" aria-hidden="true">
        <div className="scroll-rail-fill" />
      </div>

      <Navbar
        lang={lang}
        onChangeLang={setLang}
        copy={copy.nav}
        onNavigate={scrollToSection}
        hiddenDuringIntro={inIntro}
      />

      <main>
        <IronManIntro
          copy={copy.intro}
          lang={lang}
          onChangeLang={setLang}
          onSkip={() => scrollToSection("hero")}
          onProgressChange={setInIntro}
        />
        <HeroVision copy={copy.hero} onExploreWork={() => scrollToSection("work")} />
        <MarqueeStrip items={copy.marquee} />
        <BatikShowcase copy={copy.batik} />
        <SelectedSystems copy={copy.systems} />
        <ManifestoAndExperience copy={copy.manifesto} />
        <ArchiveVault copy={copy.archive} />
        <OffGridGallery copy={copy.offGrid} />
      </main>

      <MegaFooter copy={copy.footer} onBackToTop={() => scrollToSection("top")} />
    </>
  );
}

export default App;
