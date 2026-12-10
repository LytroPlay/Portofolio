import { useEffect, useRef } from "react";
import type { Lang, PortfolioCopy } from "../data/content";
import { siteMeta } from "../data/site";
import { SignatureMark } from "./SignatureMark";

interface IronManIntroProps {
  copy: PortfolioCopy["intro"];
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onSkip: () => void;
  onProgressChange?: (inIntro: boolean) => void;
}

const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const seg = (p: number, start: number, end: number) => clamp((p - start) / (end - start));

// Generate 48 precision HUD degree ticks around radius 232 in a 520x520 SVG
const HUD_TICKS = Array.from({ length: 48 }, (_, i) => {
  const angle = (i * 360) / 48;
  const rad = (angle * Math.PI) / 180;
  const major = i % 4 === 0;
  const r1 = major ? 218 : 226;
  const r2 = 236;
  return {
    key: i,
    major,
    x1: (260 + Math.cos(rad) * r1).toFixed(1),
    y1: (260 + Math.sin(rad) * r1).toFixed(1),
    x2: (260 + Math.cos(rad) * r2).toFixed(1),
    y2: (260 + Math.sin(rad) * r2).toFixed(1),
  };
});

export function IronManIntro({
  copy,
  lang,
  onChangeLang,
  onSkip,
  onProgressChange,
}: IronManIntroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pctRef = useRef<HTMLSpanElement | null>(null);
  const statusRef = useRef<HTMLSpanElement | null>(null);
  const copyRef = useRef(copy);

  useEffect(() => {
    copyRef.current = copy;
  }, [copy]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const root = document.documentElement;
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let lastInIntro = true;

    const applyMode = () => {
      if (reducedQuery.matches) {
        delete root.dataset.intro;
        section.style.setProperty("--intro-p", "1");
        section.style.setProperty("--hud-boot", "1");
        section.style.setProperty("--sig-p", "1");
        section.style.setProperty("--portal-p", "0");
        onProgressChange?.(false);
        return false;
      }
      root.dataset.intro = "pinned";
      return true;
    };

    const update = () => {
      raf = 0;
      if (reducedQuery.matches) return;

      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, section.offsetHeight - window.innerHeight);
      const p = clamp(-rect.top / travel);

      // Phase 1: 0.00 -> 0.42 Iron Man HUD charge
      const boot = seg(p, 0, 0.42);
      // Phase 2: 0.36 -> 0.70 Signature calligraphic draw (holds complete 0.70 -> 0.84)
      const sig = seg(p, 0.36, 0.7);
      // Phase 3: 0.84 -> 1.00 Iris portal transition into Hero
      const portal = seg(p, 0.84, 1);

      section.style.setProperty("--intro-p", p.toFixed(4));
      section.style.setProperty("--hud-boot", boot.toFixed(4));
      section.style.setProperty("--sig-p", sig.toFixed(4));
      section.style.setProperty("--portal-p", portal.toFixed(4));

      const pct = Math.round(boot * 100);
      if (pctRef.current) {
        pctRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
      }

      if (statusRef.current) {
        const c = copyRef.current;
        let phaseText = c.phaseStandby;
        if (p >= 0.78) phaseText = c.phaseReady;
        else if (p >= 0.44) phaseText = c.phaseSign;
        else if (p >= 0.16) phaseText = c.phaseCalibrating;
        else if (p > 0.02) phaseText = c.phaseBooting;
        statusRef.current.textContent = phaseText;
      }

      const inIntro = p < 0.88 && rect.bottom > window.innerHeight * 0.25;
      if (inIntro !== lastInIntro) {
        lastInIntro = inIntro;
        onProgressChange?.(inIntro);
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    if (applyMode()) {
      update();
      onProgressChange?.(true);
    }

    const onPrefChange = () => {
      if (applyMode()) update();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    reducedQuery.addEventListener("change", onPrefChange);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reducedQuery.removeEventListener("change", onPrefChange);
      delete root.dataset.intro;
    };
  }, [onProgressChange]);

  return (
    <section
      ref={sectionRef}
      className="ironman-intro"
      id="top"
      aria-label="Interactive M/A HUD Introduction"
    >
      <div className="ironman-stage">
        <div className="ironman-grid-bg" aria-hidden="true" />
        <div className="ironman-ambient-glow" aria-hidden="true" />

        {/* Top HUD Bar */}
        <div className="ironman-hud-top">
          <div className="ironman-sys-meta">
            <span className="ironman-sys-tag">
              <i className="pulse-dot" aria-hidden="true" />
              M.A-OS // HUD v2.6
            </span>
            <span ref={statusRef} className="ironman-phase-text">
              {copy.phaseStandby}
            </span>
          </div>

          <div className="ironman-top-actions">
            <div className="lang-switch" role="group" aria-label="Intro language switcher">
              <button
                type="button"
                className={`lang-btn ${lang === "en" ? "is-active" : ""}`}
                aria-pressed={lang === "en"}
                onClick={() => onChangeLang("en")}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-btn ${lang === "id" ? "is-active" : ""}`}
                aria-pressed={lang === "id"}
                onClick={() => onChangeLang("id")}
              >
                ID
              </button>
            </div>

            <button
              type="button"
              className="ironman-skip-btn"
              onClick={onSkip}
              data-cursor="SKIP ↘"
            >
              {copy.skip} <span aria-hidden="true">↘</span>
            </button>
          </div>
        </div>

        {/* Center Iron Man Arc Reactor + M/A Logo + Handwritten Signature Reveal */}
        <div className="ironman-core">
          <svg
            className="ironman-reactor-svg"
            viewBox="0 0 520 520"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Outer Precision Degree Ticks */}
            <g className="hud-ring-outer">
              {HUD_TICKS.map((t) => (
                <line
                  key={t.key}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  stroke={t.major ? "rgba(255, 77, 28, 0.72)" : "rgba(242, 240, 234, 0.22)"}
                  strokeWidth={t.major ? "2" : "1"}
                />
              ))}
              {/* 4 Cardinal Iron Man Aperture Brackets */}
              <path
                d="M225 14 A246 246 0 0 1 295 14 M506 225 A246 246 0 0 1 506 295 M295 506 A246 246 0 0 1 225 506 M14 295 A246 246 0 0 1 14 225"
                stroke="#FF4D1C"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>

            {/* Counter-Rotating Segmented Telemetry Ring */}
            <g className="hud-ring-mid">
              <circle
                cx="260"
                cy="260"
                r="194"
                stroke="rgba(242, 240, 234, 0.2)"
                strokeWidth="1.5"
                strokeDasharray="24 14 6 14"
              />
              <circle
                cx="260"
                cy="260"
                r="176"
                stroke="rgba(255, 77, 28, 0.35)"
                strokeWidth="4"
                strokeDasharray="48 76 18 76"
              />
            </g>

            {/* Primary Power Charge Track + Scroll-Filled Vermilion Energy Ring */}
            <circle
              cx="260"
              cy="260"
              r="152"
              stroke="rgba(242, 240, 234, 0.1)"
              strokeWidth="4"
            />
            <circle
              className="hud-charge-arc"
              cx="260"
              cy="260"
              r="152"
              pathLength={1}
              stroke="#FF4D1C"
              strokeWidth="4.5"
              strokeLinecap="round"
              transform="rotate(-90 260 260)"
            />

            {/* Inner Hexagonal Tactical Reticle */}
            <g className="hud-ring-inner">
              <circle
                cx="260"
                cy="260"
                r="118"
                stroke="rgba(242, 240, 234, 0.16)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <line x1="260" y1="126" x2="260" y2="142" stroke="#FF4D1C" strokeWidth="1.5" />
              <line x1="260" y1="378" x2="260" y2="394" stroke="#FF4D1C" strokeWidth="1.5" />
              <line x1="126" y1="260" x2="142" y2="260" stroke="#FF4D1C" strokeWidth="1.5" />
              <line x1="378" y1="260" x2="394" y2="260" stroke="#FF4D1C" strokeWidth="1.5" />
            </g>
          </svg>

          {/* Center M/A Monogram + Live Charge Readout */}
          <div className="ironman-logo-cluster">
            <div className="ironman-logo">
              M<span>/</span>A
            </div>
            <div className="ironman-charge-readout">
              <span className="ironman-charge-label">{copy.powerLabel}</span>
              <span ref={pctRef} className="ironman-charge-pct">
                00%
              </span>
            </div>
          </div>

          {/* Scroll-Scrubbed Authentic Handwritten Signature Reveal */}
          <div className="ironman-signature-stage">
            <span className="ironman-verified-pill">
              <i className="pulse-dot" aria-hidden="true" />
              {copy.verifiedLabel}
            </span>
            <SignatureMark scrubbed glow className="ironman-signature-svg" />
            <span className="ironman-owner-name">MUFLI AGNAL NOORSHODIQ</span>
          </div>
        </div>

        {/* Bottom HUD Telemetry Strip */}
        <div className="ironman-hud-bottom">
          <span className="ironman-coord">
            SOUTH JAKARTA · {siteMeta.locationCoords}
          </span>

          <div className="ironman-scroll-prompt">
            <span>{copy.scrollCue}</span>
            <div className="ironman-chevrons" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
          </div>

          <span className="ironman-spec">EFFICIENTNET-V2B0 · LLM READY</span>
        </div>
      </div>
    </section>
  );
}
