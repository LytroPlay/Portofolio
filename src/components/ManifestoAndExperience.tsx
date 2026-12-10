import { useEffect, useRef } from "react";
import type { PortfolioCopy } from "../data/content";
import { ContourCanvas } from "./ContourCanvas";
import { SignatureMark } from "./SignatureMark";

interface ManifestoAndExperienceProps {
  copy: PortfolioCopy["manifesto"];
}

export function ManifestoAndExperience({ copy }: ManifestoAndExperienceProps) {
  const leadRef = useRef<HTMLParagraphElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  // Scroll-scrubbed word-by-word illumination + scroll-drawn vertical experience spine
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const leadEl = leadRef.current;
    const tlEl = timelineRef.current;

    if (reduced) {
      if (leadEl) {
        leadEl.querySelectorAll<HTMLElement>(".scrub-word").forEach((w) => {
          w.style.opacity = "1";
        });
      }
      if (tlEl) tlEl.style.setProperty("--spine-p", "1");
      return;
    }

    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;

      if (leadEl) {
        const rect = leadEl.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (vh * 0.88 - rect.top) / (vh * 0.56)));
        const words = leadEl.querySelectorAll<HTMLElement>(".scrub-word");
        const total = Math.max(1, words.length);
        words.forEach((word, i) => {
          const threshold = i / total;
          const local = Math.max(0, Math.min(1, (progress - threshold * 0.85) / 0.18));
          word.style.opacity = (0.18 + local * 0.82).toFixed(3);
        });
      }

      if (tlEl) {
        const rect = tlEl.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (vh * 0.8 - rect.top) / Math.max(1, rect.height * 0.85)));
        tlEl.style.setProperty("--spine-p", p.toFixed(3));
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [copy.lead]);

  const leadWords = copy.lead.split(" ");

  return (
    <section className="section-light" id="about" aria-labelledby="manifesto-heading">
      <ContourCanvas tone="light" />

      <div className="container">
        <div className="manifesto-grid">
          <div className="manifesto-heading" data-reveal data-anim="mask">
            <p className="section-eyebrow">{copy.eyebrow}</p>
            <h2 id="manifesto-heading">
              {copy.titleLine1}
              <em className="serif-italic">{copy.titleItalic}</em>
            </h2>
            <div className="manifesto-sig-block">
              <SignatureMark />
              <small>{copy.signatureCaption}</small>
            </div>
          </div>

          <div className="manifesto-copy">
            <p ref={leadRef} className="manifesto-lead">
              {leadWords.map((word, idx) => (
                <span key={`${word}-${idx}`} className="scrub-word">
                  {word}{" "}
                </span>
              ))}
            </p>
            {copy.paragraphs.map((text, idx) => (
              <p key={text.slice(0, 28)} data-reveal data-delay={String(idx + 1)}>
                {text}
              </p>
            ))}
          </div>
        </div>

        <div className="stack-block">
          <p className="section-eyebrow" data-reveal>
            {copy.skillsEyebrow}
          </p>
          <div className="stack-grid">
            {copy.skills.map((group, idx) => (
              <article
                className="stack-card"
                key={group.label}
                data-reveal
                data-anim="flip"
                data-delay={String(idx % 4)}
              >
                <span className="stack-index">{group.index}</span>
                <h3>{group.label}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="experience-block" id="experience">
          <div className="section-header" data-reveal data-anim="mask">
            <div>
              <p className="section-eyebrow">{copy.experienceEyebrow}</p>
              <h2 className="section-title">
                {copy.experienceTitleStart}{" "}
                <em className="serif-italic">{copy.experienceTitleItalic}</em>
              </h2>
            </div>
            <p className="section-intro">{copy.experienceIntro}</p>
          </div>

          <div ref={timelineRef} className="timeline-list">
            <div className="timeline-spine" aria-hidden="true">
              <div className="timeline-spine-fill" />
            </div>

            {copy.experience.map((item, idx) => (
              <article
                className="timeline-row"
                key={item.role}
                data-reveal
                data-anim="wipe"
                data-delay={String(idx)}
              >
                <div className="timeline-period">
                  <i className="timeline-beacon" aria-hidden="true" />
                  {item.period}
                </div>
                <div>
                  <span className="timeline-org">{item.org}</span>
                  <h3>{item.role}</h3>
                  <p>{item.description}</p>
                </div>
                <div className="timeline-stat">
                  <strong>{item.metric}</strong>
                  <small>{item.metricLabel}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
