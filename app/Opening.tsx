import type { CSSProperties, ReactNode } from "react";

function Letters({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <span className="name-letters" aria-hidden="true">
      {Array.from(text).map((letter, index) => (
        <span className="name-letter" key={index} style={{ "--letter": index + offset } as CSSProperties}>
          {letter === " " ? "\u00a0" : letter}
        </span>
      ))}
    </span>
  );
}

export default function Opening({ children }: { children: ReactNode }) {
  return (
    <section className="opening-story" id="top" aria-label="Meet Mufli Agnal Noorshodiq">
      <div className="opening-stage">
        <div className="intro-panel">
          <div className="intro-atmosphere" aria-hidden="true">
            <div className="intro-orbit intro-orbit-one" />
            <div className="intro-orbit intro-orbit-two" />
            <span className="orbit-point" />
          </div>
          <div className="intro-content">
            <div className="intro-prelude">
              <p><span className="intro-cross" aria-hidden="true">✳</span> A curious mind. A practical builder.</p>
              <span className="intro-edition">SELECTED PORTFOLIO / 2026</span>
            </div>
            <h1 className="intro-name" aria-label="Mufli Agnal Noorshodiq">
              <span className="name-row name-row-first"><Letters text="MUFLI" /><em><Letters text="AGNAL" offset={4} /></em></span>
              <span className="name-row name-row-last"><Letters text="NOORSHODIQ" offset={8} /><span className="name-period" aria-hidden="true">.</span></span>
            </h1>
            <div className="intro-caption">
              <p>Turning curiosity into<br /><em>intelligence that works.</em></p>
              <div className="intro-disciplines"><span>ARTIFICIAL INTELLIGENCE</span><span>MACHINE LEARNING</span><span>SOFTWARE ENGINEERING</span></div>
            </div>
          </div>
          <div className="intro-bottom">
            <span className="intro-location"><i /> SOUTH JAKARTA, INDONESIA</span>
            <a className="scroll-invitation" href="#home"><span className="scroll-invitation-icon" aria-hidden="true">↓</span><span>SCROLL TO MEET ME<span className="scroll-invitation-sub">There&apos;s a builder behind the name.</span></span></a>
            <a className="intro-skip" href="#work">Jump to the work <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="hero-stage" id="home">{children}</div>
      </div>
    </section>
  );
}
