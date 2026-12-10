import { useEffect, useState } from "react";
import type { PortfolioCopy } from "../data/content";
import { asset } from "../lib/asset";

interface SelectedSystemsProps {
  copy: PortfolioCopy["systems"];
}

interface FlightRow {
  code: string;
  route: string;
  status: string;
  variant: "boarding" | "gate" | "delay";
}

const FLIGHT_FRAMES: FlightRow[][] = [
  [
    { code: "GA203", route: "CGK → YIA", status: "DELAY 15'", variant: "delay" },
    { code: "QZ220", route: "CGK → DPS", status: "GATE 04", variant: "gate" },
    { code: "QG120", route: "CGK → SUB", status: "BOARDING", variant: "boarding" },
    { code: "ID6512", route: "CGK → SIN", status: "GATE 09", variant: "gate" },
  ],
  [
    { code: "GA203", route: "CGK → YIA", status: "BOARDING", variant: "boarding" },
    { code: "QZ220", route: "CGK → DPS", status: "GATE 04", variant: "gate" },
    { code: "QG120", route: "CGK → SUB", status: "FINAL CALL", variant: "boarding" },
    { code: "ID6512", route: "CGK → SIN", status: "DELAY 10'", variant: "delay" },
  ],
  [
    { code: "GA203", route: "CGK → YIA", status: "DEPARTED", variant: "gate" },
    { code: "QZ220", route: "CGK → DPS", status: "BOARDING", variant: "boarding" },
    { code: "QG120", route: "CGK → SUB", status: "GATE 02", variant: "gate" },
    { code: "ID6512", route: "CGK → SIN", status: "ON TIME", variant: "gate" },
  ],
];

function apply3DTilt(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const nx = (e.clientX - rect.left) / rect.width;
  const ny = (e.clientY - rect.top) / rect.height;
  el.style.setProperty("--rx", `${((0.5 - ny) * 7).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${((nx - 0.5) * 7).toFixed(2)}deg`);
  el.style.setProperty("--gx", `${(nx * 100).toFixed(1)}%`);
  el.style.setProperty("--gy", `${(ny * 100).toFixed(1)}%`);
}

function reset3DTilt(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}

function FlightBoard({
  title,
  liveLabel,
  footer,
}: {
  title: string;
  liveLabel: string;
  footer: string;
}) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [packetCount, setPacketCount] = useState(142);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % FLIGHT_FRAMES.length);
      setPacketCount((prev) => prev + 3);
    }, 3200);

    return () => window.clearInterval(timer);
  }, []);

  const rows = FLIGHT_FRAMES[frameIndex];

  return (
    <div className="flight-board" aria-hidden="true">
      <div className="flight-board-top">
        <span>{title}</span>
        <span className="flight-live-pill">
          <i className="pulse-dot" />
          {liveLabel}
        </span>
      </div>

      <div className="flight-rows">
        {rows.map((row) => (
          <div
            className={`flight-row ${row.variant === "boarding" ? "is-highlight" : ""}`}
            key={row.code}
          >
            <span className="flight-code">{row.code}</span>
            <span className="flight-dest">{row.route}</span>
            <span
              key={`${row.code}-${row.status}`}
              className={`flight-status flap-flip ${row.variant}`}
            >
              {row.status}
            </span>
          </div>
        ))}
      </div>

      <div className="flight-board-footer">
        <span>{footer}</span>
        <span className="flight-pkt-chip">PKT #{packetCount}</span>
      </div>
    </div>
  );
}

export function SelectedSystems({ copy }: SelectedSystemsProps) {
  return (
    <section className="section-dark systems-section" id="systems" aria-labelledby="systems-heading">
      <div className="container">
        <div className="section-header" data-reveal data-anim="mask">
          <div>
            <p className="section-eyebrow">{copy.eyebrow}</p>
            <h2 className="section-title" id="systems-heading">
              {copy.titleStart} <em className="serif-italic">{copy.titleItalic}</em>
            </h2>
          </div>
          <p className="section-intro">{copy.intro}</p>
        </div>

        <div className="systems-grid">
          <article
            className="system-card tilt-card"
            data-reveal
            data-anim="depth"
            onPointerMove={apply3DTilt}
            onPointerLeave={reset3DTilt}
          >
            <div className="system-media">
              <span className="system-index">{copy.ecommerce.index}</span>
              <img
                src={asset("/ecommerce-homepage.png")}
                alt="MufliShop computer components e-commerce storefront homepage"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="system-body">
              <span className="system-type">{copy.ecommerce.type}</span>
              <h3>{copy.ecommerce.title}</h3>
              <p>{copy.ecommerce.description}</p>
              <div className="tag-list">
                {copy.ecommerce.tags.map((tag) => (
                  <span className="tag-chip" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <a
                className="system-link"
                href={copy.ecommerce.repo}
                target="_blank"
                rel="noreferrer"
                data-cursor="REPO ↗"
              >
                {copy.exploreRepo} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>

          <article
            className="system-card tilt-card"
            data-reveal
            data-anim="depth"
            data-delay="1"
            onPointerMove={apply3DTilt}
            onPointerLeave={reset3DTilt}
          >
            <div className="system-media">
              <span className="system-index">{copy.flight.index}</span>
              <FlightBoard
                title={copy.flight.boardTitle}
                liveLabel={copy.flight.boardLive}
                footer={copy.flight.boardFooter}
              />
            </div>
            <div className="system-body">
              <span className="system-type">{copy.flight.type}</span>
              <h3>{copy.flight.title}</h3>
              <p>{copy.flight.description}</p>
              <div className="tag-list">
                {copy.flight.tags.map((tag) => (
                  <span className="tag-chip" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <a
                className="system-link"
                href={copy.flight.repo}
                target="_blank"
                rel="noreferrer"
                data-cursor="REPO ↗"
              >
                {copy.exploreRepo} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>

        <article className="system-strip" data-reveal data-anim="wipe">
          <div>
            <span className="system-type">
              {`${copy.payroll.index} // ${copy.payroll.type}`}
            </span>
            <h3>{copy.payroll.title}</h3>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <p>{copy.payroll.description}</p>
            <div className="tag-list">
              {copy.payroll.tags.map((tag) => (
                <span className="tag-chip" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <a
            className="btn btn-outline-light"
            href={copy.payroll.repo}
            target="_blank"
            rel="noreferrer"
            data-cursor="REPO ↗"
          >
            {copy.viewRepo} <span aria-hidden="true">↗</span>
          </a>
        </article>
      </div>
    </section>
  );
}
