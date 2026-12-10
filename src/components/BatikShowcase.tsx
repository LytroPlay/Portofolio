import { useEffect, useState } from "react";
import type { PortfolioCopy } from "../data/content";
import { asset } from "../lib/asset";
import { ContourCanvas } from "./ContourCanvas";

interface BatikShowcaseProps {
  copy: PortfolioCopy["batik"];
}

const BATIK_LIVE_URL = "https://batikai-efficientnetv2b0-skripsi-328527056299.asia-southeast2.run.app/";
const BATIK_REPO_URL = "https://github.com/LytroPlay/BatikAI-Efficientnetv2b0-Skripsi";

const SCREEN_PROBS = [
  [
    { label: "EVAL ACCURACY", pct: 86.9 },
    { label: "UAT SCORE", pct: 98.8 },
  ],
  [
    { label: "PREPROCESS 224PX", pct: 100 },
    { label: "PIPELINE LATENCY", pct: 92 },
  ],
  [
    { label: "BATIK MEGAMENDUNG", pct: 100 },
    { label: "MODEL CONFIDENCE", pct: 99.4 },
  ],
  [
    { label: "MACRO F1 SCORE", pct: 86.3 },
    { label: "DATASET BALANCE", pct: 100 },
  ],
];

export function BatikShowcase({ copy }: BatikShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % copy.screens.length);
    }, 5400);

    return () => window.clearInterval(timer);
  }, [copy.screens.length, paused]);

  const currentScreen = copy.screens[activeIndex] ?? copy.screens[0];
  const currentBars = SCREEN_PROBS[activeIndex] ?? SCREEN_PROBS[0];

  return (
    <section className="section-dark" id="work" aria-labelledby="batik-heading">
      <ContourCanvas tone="dark" />

      <div className="container">
        <div className="section-header" data-reveal data-anim="mask">
          <div>
            <p className="section-eyebrow">{copy.eyebrow}</p>
            <h2 className="section-title" id="batik-heading">
              {copy.titleStart} <em className="serif-italic">{copy.titleItalic}</em>
            </h2>
          </div>
          <p className="section-intro">{copy.subtitle}</p>
        </div>

        <article
          className="batik-shell"
          data-reveal
          data-anim="depth"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="batik-copy">
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <span className="batik-badge">
                <i className="pulse-dot" aria-hidden="true" />
                {copy.badge}
              </span>
              <h3>{copy.headline}</h3>
              <p>{copy.body}</p>

              {/* Dynamic Inference Telemetry Bars synced with active screen */}
              <div className="batik-telemetry-bars" aria-hidden="true">
                {currentBars.map((bar) => (
                  <div className="batik-bar-row" key={bar.label}>
                    <div className="batik-bar-head">
                      <span>{bar.label}</span>
                      <strong>{bar.pct.toFixed(1)}%</strong>
                    </div>
                    <div className="batik-bar-track">
                      <div className="batik-bar-fill" style={{ width: `${bar.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="tag-list" aria-label="BatikAI technologies">
                {copy.techStack.map((tech) => (
                  <span className="tag-chip" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="batik-actions">
              <a
                className="btn btn-signal"
                href={BATIK_LIVE_URL}
                target="_blank"
                rel="noreferrer"
                data-cursor="LIVE APP ↗"
              >
                {copy.liveCta} <span aria-hidden="true">↗</span>
              </a>
              <a
                className="btn btn-outline-light"
                href={BATIK_REPO_URL}
                target="_blank"
                rel="noreferrer"
                data-cursor="SOURCE ↗"
              >
                {copy.sourceCta} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="batik-viewport">
            <div className="batik-tabs" role="tablist" aria-label="BatikAI product screens">
              {copy.screens.map((screen, idx) => (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className={`batik-tab ${idx === activeIndex ? "is-active" : ""}`}
                  onClick={() => {
                    setActiveIndex(idx);
                    setPaused(true);
                  }}
                >
                  <small>{screen.code}</small>
                  <span>{screen.label}</span>
                </button>
              ))}
            </div>

            <div className="browser-frame browser-frame-scanner" data-cursor="BATIKAI V2">
              <div className="browser-bar">
                <div className="browser-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <span className="browser-telemetry">{currentScreen.telemetry}</span>
              </div>
              <div className="browser-screen">
                <img
                  key={currentScreen.id}
                  src={asset(currentScreen.image)}
                  alt={currentScreen.alt}
                  loading="lazy"
                  decoding="async"
                />
                <div className="batik-laser-beam" aria-hidden="true" />
              </div>
            </div>

            <p className="batik-screen-caption">{currentScreen.caption}</p>
          </div>
        </article>

        <div className="kpi-grid">
          {copy.kpis.map((kpi, idx) => (
            <div
              className="kpi-card"
              key={kpi.label}
              data-reveal
              data-anim="wipe"
              data-delay={String(idx % 3)}
            >
              <small>{kpi.label}</small>
              <strong>{kpi.value}</strong>
              <p>{kpi.detail}</p>
            </div>
          ))}
        </div>

        <div className="pipeline-box" data-reveal data-anim="wipe">
          <p className="pipeline-label">{copy.pipelineLabel}</p>
          <div className="pipeline-rail" aria-hidden="true">
            <div className="pipeline-pulse" />
          </div>
          <div className="pipeline-steps">
            {copy.pipeline.map((node) => (
              <div className="pipeline-node" key={node.step}>
                <span>{node.step}</span>
                <strong>{node.title}</strong>
                <small>{node.meta}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
