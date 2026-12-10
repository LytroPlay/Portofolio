import { useState } from "react";
import type { PortfolioCopy } from "../data/content";
import { siteMeta } from "../data/site";
import { useJakartaClock } from "../lib/useClock";
import { SignatureMark } from "./SignatureMark";

interface MegaFooterProps {
  copy: PortfolioCopy["footer"];
  onBackToTop: () => void;
}

function magneticMove(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
  const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
  el.style.setProperty("--mx", `${dx.toFixed(1)}px`);
  el.style.setProperty("--my", `${dy.toFixed(1)}px`);
}

function magneticReset(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  el.style.setProperty("--mx", "0px");
  el.style.setProperty("--my", "0px");
}

export function MegaFooter({ copy, onBackToTop }: MegaFooterProps) {
  const [copied, setCopied] = useState(false);
  const clock = useJakartaClock();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteMeta.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${siteMeta.email}`;
    }
  };

  return (
    <footer className="mega-footer" id="contact">
      <div className="footer-glow" aria-hidden="true" />

      <div className="container footer-inner">
        <div className="footer-hero-row" data-reveal data-anim="mask">
          <div>
            <p className="section-eyebrow">{copy.eyebrow}</p>
            <h2 className="footer-headline">
              {copy.headlineLine1}
              <em className="serif-italic">{copy.headlineItalic}</em>
            </h2>
          </div>
          <div className="footer-signoff">
            <SignatureMark glow className="footer-sig-svg" />
            <span className="footer-sig-tag">SIGNED // MUFLI AGNAL</span>
          </div>
        </div>

        <div className="contact-grid">
          <button
            type="button"
            className="contact-tile magnetic-tile"
            onClick={handleCopyEmail}
            onPointerMove={magneticMove}
            onPointerLeave={magneticReset}
            data-cursor={copied ? "COPIED ✓" : "COPY"}
            data-reveal
            data-anim="flip"
          >
            <span className="contact-tile-label">
              <span>EMAIL</span>
              <i aria-hidden="true">{copied ? "✓" : "⧉"}</i>
            </span>
            <strong>{siteMeta.email}</strong>
            <span className="contact-tile-hint">
              {copied ? copy.copiedEmail : copy.copyEmail}
            </span>
          </button>

          <a
            className="contact-tile magnetic-tile"
            href={siteMeta.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            onPointerMove={magneticMove}
            onPointerLeave={magneticReset}
            data-cursor="CHAT ↗"
            data-reveal
            data-anim="flip"
            data-delay="1"
          >
            <span className="contact-tile-label">
              <span>{copy.whatsappLabel}</span>
              <i aria-hidden="true">↗</i>
            </span>
            <strong>{siteMeta.whatsappDisplay}</strong>
            <span className="contact-tile-hint">Direct message</span>
          </a>

          <a
            className="contact-tile magnetic-tile"
            href={siteMeta.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            onPointerMove={magneticMove}
            onPointerLeave={magneticReset}
            data-cursor="LINKEDIN ↗"
            data-reveal
            data-anim="flip"
            data-delay="2"
          >
            <span className="contact-tile-label">
              <span>{copy.linkedinLabel}</span>
              <i aria-hidden="true">↗</i>
            </span>
            <strong>Mufli Agnal Noorshodiq</strong>
            <span className="contact-tile-hint">{copy.linkedinAction}</span>
          </a>

          <a
            className="contact-tile magnetic-tile"
            href={siteMeta.githubUrl}
            target="_blank"
            rel="noreferrer"
            onPointerMove={magneticMove}
            onPointerLeave={magneticReset}
            data-cursor="GITHUB ↗"
            data-reveal
            data-anim="flip"
            data-delay="3"
          >
            <span className="contact-tile-label">
              <span>{copy.githubLabel}</span>
              <i aria-hidden="true">↗</i>
            </span>
            <strong>{copy.githubAction}</strong>
            <span className="contact-tile-hint">Repositories &amp; code</span>
          </a>
        </div>

        <div className="footer-availability" data-reveal>
          <i className="pulse-dot" aria-hidden="true" />
          <span>{copy.availability}</span>
        </div>

        <div className="footer-bottom">
          <a
            className="nav-wordmark"
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onBackToTop();
            }}
          >
            M<span>/</span>A
          </a>

          <span>{copy.builtIn}</span>

          <span className="footer-clock">
            <i className="pulse-dot" aria-hidden="true" />
            {copy.localClockPrefix} {clock}
          </span>

          <button type="button" className="footer-top-btn" onClick={onBackToTop}>
            {copy.backToTop} <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
