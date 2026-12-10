import { useEffect, useState } from "react";
import type { CredentialItem, PortfolioCopy } from "../data/content";
import { asset } from "../lib/asset";

interface ArchiveVaultProps {
  copy: PortfolioCopy["archive"];
}

export function ArchiveVault({ copy }: ArchiveVaultProps) {
  const [selected, setSelected] = useState<CredentialItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--sx", `${(nx * 100).toFixed(1)}%`);
    el.style.setProperty("--sy", `${(ny * 100).toFixed(1)}%`);
    el.style.setProperty("--rx", `${((0.5 - ny) * 9).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((nx - 0.5) * 9).toFixed(2)}deg`);
    el.style.setProperty("--holo-angle", `${Math.round(nx * 180 + ny * 90)}deg`);
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <section className="section-dark" id="archive" aria-labelledby="archive-heading">
      <div className="container">
        <div className="section-header" data-reveal data-anim="mask">
          <div>
            <p className="section-eyebrow">{copy.eyebrow}</p>
            <h2 className="section-title" id="archive-heading">
              {copy.titleStart} <em className="serif-italic">{copy.titleItalic}</em>
            </h2>
          </div>
          <p className="section-intro">{copy.intro}</p>
        </div>

        <div className="archive-grid">
          {copy.credentials.map((cred, idx) => (
            <button
              type="button"
              key={cred.id}
              className="archive-card holo-card"
              onClick={() => setSelected(cred)}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
              data-cursor="INSPECT"
              data-reveal
              data-anim="fan"
              data-delay={String(idx % 3)}
            >
              <div className="archive-card-top">
                <span className="archive-tag">{cred.tag}</span>
                <span className="archive-year">{cred.year}</span>
              </div>
              <div className="archive-thumb">
                <img
                  src={asset(cred.image)}
                  alt={`${cred.title} certificate preview`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3>{cred.title}</h3>
              <p className="archive-issuer">{cred.issuer}</p>
              <span className="archive-cta">
                {copy.inspectLabel} <span aria-hidden="true">↗</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-cert-title"
        >
          <button
            type="button"
            aria-label={copy.closeModal}
            onClick={() => setSelected(null)}
            style={{ position: "fixed", inset: 0, cursor: "default", zIndex: 0 }}
          />
          <div className="modal-panel" style={{ position: "relative", zIndex: 1 }}>
            <div className="modal-media">
              <img src={asset(selected.image)} alt={`${selected.title} certificate`} />
            </div>
            <div className="modal-info">
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelected(null)}
              >
                {copy.closeModal} ✕
              </button>
              <span className="section-eyebrow" style={{ marginBottom: 0 }}>
                {selected.tag} · {selected.year}
              </span>
              <h3 id="modal-cert-title">{selected.title}</h3>
              <p
                style={{
                  color: "var(--paper)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                }}
              >
                {selected.issuer}
              </p>
              <p>{selected.summary}</p>

              <div className="modal-actions">
                <a
                  className="btn btn-signal"
                  href={asset(selected.file)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {selected.isPdf ? copy.openPdf : copy.openOriginal}{" "}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
