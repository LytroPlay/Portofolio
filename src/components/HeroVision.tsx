import { useRef, useState } from "react";
import type { PortfolioCopy } from "../data/content";
import { siteMeta } from "../data/site";
import { asset } from "../lib/asset";
import { ContourCanvas } from "./ContourCanvas";
import { SignatureMark } from "./SignatureMark";

interface HeroVisionProps {
  copy: PortfolioCopy["hero"];
  onExploreWork: () => void;
}

export function HeroVision({ copy, onExploreWork }: HeroVisionProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [lockedVision, setLockedVision] = useState(false);
  const [hovering, setHovering] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    // Subtle 3D tilt following cursor
    const rx = ((0.5 - ny) * 8).toFixed(2);
    const ry = ((nx - 0.5) * 8).toFixed(2);
    el.style.setProperty("--tilt-x", `${rx}deg`);
    el.style.setProperty("--tilt-y", `${ry}deg`);

    if (!lockedVision) {
      el.style.setProperty("--lens-x", `${(nx * 100).toFixed(1)}%`);
      el.style.setProperty("--lens-y", `${(ny * 100).toFixed(1)}%`);
      el.style.setProperty("--lens-r", "168px");
      if (!hovering) setHovering(true);
    }
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    setHovering(false);
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
    if (!lockedVision) {
      el.style.setProperty("--lens-r", "0px");
    }
  };

  return (
    <section className="hero-section" id="hero" aria-labelledby="hero-name">
      <ContourCanvas tone="light" />

      <div className="container hero-inner">
        <div className="hero-meta-strip">
          <span className="hero-meta-badge">
            <i className="pulse-dot" aria-hidden="true" />
            {copy.statusBadge}
          </span>
          <span>
            {copy.location} · {siteMeta.locationCoords}
          </span>
          <span>{copy.edition}</span>
        </div>

        <h1 className="hero-poster-name" id="hero-name" aria-label={siteMeta.name} data-reveal data-anim="mask">
          <span className="mask-word">
            <span>MUFLI</span>
          </span>
          <span className="mask-word name-accent">
            <span>AGNAL</span>
          </span>
          <span className="mask-word name-surname">
            <span>NOORSHODIQ</span>
          </span>
        </h1>

        <div className="hero-grid">
          <div className="hero-copy" data-reveal data-anim="mask">
            <h2 className="hero-statement">
              {copy.headlineLine1} <em className="serif-italic">{copy.headlineItalic}</em>{" "}
              {copy.headlineLine3}
            </h2>

            <p className="hero-lede">{copy.lede}</p>

            <div className="hero-actions">
              <a
                className="btn btn-signal"
                href="#work"
                data-cursor="EXPLORE ↘"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreWork();
                }}
              >
                {copy.ctaPrimary} <span aria-hidden="true">↘</span>
              </a>
              <a
                className="btn btn-outline-dark"
                href={siteMeta.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="GITHUB ↗"
              >
                {copy.ctaSecondary} <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="hero-signature-row">
              <SignatureMark className="hero-sig-svg" />
              <a
                href="#work"
                className="hero-scroll-cue"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreWork();
                }}
              >
                <span aria-hidden="true">↓</span>
                {copy.scrollPrompt}
              </a>
            </div>
          </div>

          <div
            ref={stageRef}
            className={`vision-stage ${lockedVision ? "is-locked" : ""}`}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            data-cursor="AI SCAN"
            data-reveal
            data-anim="shutter"
            data-delay="1"
            aria-label="Interactive portrait of Mufli Agnal Noorshodiq in Shirakawa-go snow village with JARVIS AI Vision pose scanner"
          >
            <div className="vision-corners" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </div>

            {/* Base Full-Bleed Shirakawa-go Editorial Photo */}
            <div className="vision-layer vision-layer-base">
              <img
                className="vision-photo"
                src={asset("/mufli-shirakawa-hero.jpg")}
                alt="Mufli Agnal Noorshodiq smiling with arms wide open in front of a snow-covered traditional Shirakawa-go house in Japan"
                fetchPriority="high"
                decoding="async"
              />
              <div className="vision-vignette" aria-hidden="true" />
            </div>

            {/* Cursor-Revealed JARVIS Computer Vision Pose & Architecture Blueprint Layer */}
            <div className="vision-layer vision-layer-ai" aria-hidden="true">
              <img
                className="vision-photo vision-photo-ai"
                src={asset("/mufli-shirakawa-hero.jpg")}
                alt=""
                decoding="async"
              />
              <div className="vision-scanline" />
              <svg className="vision-mesh-svg" viewBox="0 0 440 500" fill="none">
                {/* Architectural wireframe around Gassho-zukuri roof behind Mufli */}
                <polygon
                  points="220,108 118,224 322,224"
                  stroke="rgba(255, 77, 28, 0.52)"
                  strokeWidth="1.2"
                  strokeDasharray="5 5"
                />
                {/* Face & Torso Computer Vision Target Reticle */}
                <rect
                  x="178"
                  y="214"
                  width="86"
                  height="96"
                  rx="6"
                  stroke="#FF4D1C"
                  strokeWidth="1.6"
                  strokeDasharray="6 4"
                />
                {/* Pose-Estimation Skeleton across Mufli's outstretched arms */}
                <path
                  d="M 104 246 L 154 276 L 194 274 L 220 264 L 248 274 L 292 274 L 348 242 M 220 264 L 220 356 L 196 420 M 220 356 L 248 420"
                  stroke="#FF693D"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Glowing Neural Keypoint Nodes */}
                {[
                  [104, 246],
                  [154, 276],
                  [194, 274],
                  [220, 264],
                  [248, 274],
                  [292, 274],
                  [348, 242],
                  [220, 356],
                ].map(([cx, cy]) => (
                  <g key={`${cx}-${cy}`}>
                    <circle cx={cx} cy={cy} r="6.5" stroke="#FF4D1C" strokeWidth="1" opacity="0.6" />
                    <circle cx={cx} cy={cy} r="3.2" fill="#F4F2EC" stroke="#FF4D1C" strokeWidth="1.5" />
                  </g>
                ))}
                {/* Iron Man style circular head target arc */}
                <circle
                  cx="220"
                  cy="248"
                  r="34"
                  stroke="#FF4D1C"
                  strokeWidth="1.3"
                  strokeDasharray="16 10"
                />
                <text
                  x="104"
                  y="204"
                  fill="#FF693D"
                  fontSize="9.5"
                  fontFamily="Geist Mono, monospace"
                  letterSpacing="1.2"
                >
                  POSE_NET // ARMS_OPEN [0.994] · SHIRAKAWA-GO
                </text>
              </svg>
            </div>

            <div className="vision-hud-top">
              <span className="vision-loc-chip">36.2578° N · SHIRAKAWA-GO</span>
              <button
                type="button"
                className={`vision-toggle-btn ${lockedVision ? "is-active" : ""}`}
                aria-pressed={lockedVision}
                onClick={() => setLockedVision((prev) => !prev)}
              >
                <i className="pulse-dot" aria-hidden="true" />
                {lockedVision ? copy.visionToggleOn : copy.visionToggleOff}
              </button>
            </div>

            <div className="vision-hud-bottom">
              <div className="vision-readout">
                <strong>
                  {hovering || lockedVision ? copy.visionTag : "FLAGSHIP // EFFICIENTNETV2B0"}
                </strong>
                <span>{hovering || lockedVision ? copy.visionConfidence : copy.visionClass}</span>
              </div>
              <span className="vision-hint-pill">{copy.visionHintDesktop}</span>
            </div>
          </div>
        </div>

        <div className="hero-metrics" aria-label="Career highlights">
          {copy.metrics.map((metric, idx) => (
            <div
              className="metric-cell"
              key={metric.label}
              data-reveal
              data-anim="wipe"
              data-delay={String(idx % 3)}
            >
              <strong
                className="metric-value"
                data-count={metric.value}
                data-decimals={metric.decimals ?? 0}
                data-prefix={metric.prefix ?? ""}
                data-suffix={metric.suffix ?? ""}
              >
                {metric.prefix ?? ""}
                {metric.value.toFixed(metric.decimals ?? 0)}
                {metric.suffix ?? ""}
              </strong>
              <span className="metric-label">{metric.label}</span>
              <span className="metric-sub">{metric.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
