import { useEffect, useState } from "react";
import type { Lang, PortfolioCopy } from "../data/content";
import { siteMeta } from "../data/site";
import { asset } from "../lib/asset";
import { useJakartaClock } from "../lib/useClock";
import { ContourCanvas } from "./ContourCanvas";

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  copy: PortfolioCopy["nav"];
  onNavigate: (id: string) => void;
  hiddenDuringIntro?: boolean;
}

const COLLAGE_TILES = [
  { id: "work", image: "/batikai-full-v2.png", label: "01 // BATIKAI" },
  { id: "systems", image: "/ecommerce-homepage.png", label: "02 // SYSTEMS" },
  { id: "archive", image: "/claude-ai-fluency-builders-2026.png", label: "04 // ARCHIVE" },
  { id: "off-grid", image: "/mufli-beyond.jpg", label: "05 // KYOTO" },
];

export function Navbar({
  lang,
  onChangeLang,
  copy,
  onNavigate,
  hiddenDuringIntro = false,
}: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string>("work");
  const clock = useJakartaClock();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const activeNavItem = copy.items.find((item) => item.id === hoveredId) ?? copy.items[0];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className={`nav-wrap ${hiddenDuringIntro && !open ? "is-tucked" : ""}`}>
        <nav className="nav-bar" aria-label="Primary navigation">
          <div className="nav-brand">
            <a
              className="nav-wordmark"
              href="#hero"
              onClick={(e) => handleLinkClick(e, "hero")}
              aria-label="Mufli Agnal home"
            >
              M<span>/</span>A
            </a>
            <span className="nav-status">
              <i className="pulse-dot" aria-hidden="true" />
              {copy.status}
            </span>
          </div>

          <div className="nav-quick-links">
            <a href="#work" onClick={(e) => handleLinkClick(e, "work")}>
              {copy.items[0].label}
            </a>
            <a href="#systems" onClick={(e) => handleLinkClick(e, "systems")}>
              {copy.items[1].label}
            </a>
            <a href="#about" onClick={(e) => handleLinkClick(e, "about")}>
              {copy.items[2].label}
            </a>
            <a href="#archive" onClick={(e) => handleLinkClick(e, "archive")}>
              {copy.items[3].label}
            </a>
            <a href="#contact" onClick={(e) => handleLinkClick(e, "contact")}>
              {copy.items[5].label}
            </a>
          </div>

          <div className="nav-controls">
            <div className="lang-switch" role="group" aria-label="Language switcher">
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
              className="menu-trigger"
              aria-expanded={open}
              aria-controls="fullscreen-menu"
              onClick={() => setOpen((prev) => !prev)}
            >
              <span>{open ? copy.menuClose : copy.menuOpen}</span>
              <span className="menu-trigger-icon" aria-hidden="true">
                +
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div
        id="fullscreen-menu"
        className={`menu-overlay ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <ContourCanvas tone="dark" />

        <div className="menu-grid">
          <div>
            <p className="menu-eyebrow">{copy.menuEyebrow}</p>
            <ul className="menu-list">
              {copy.items.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`menu-link ${hoveredId === item.id ? "is-hovered" : ""}`}
                    tabIndex={open ? 0 : -1}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onFocus={() => setHoveredId(item.id)}
                    onClick={(e) => handleLinkClick(e, item.id)}
                  >
                    <span className="menu-link-num">{item.num}</span>
                    <span className="menu-link-title">{item.label}</span>
                    <span className="menu-link-sub">{item.subtitle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="menu-preview-shell" aria-hidden="true">
            <div className="menu-preview-collage">
              {COLLAGE_TILES.map((tile) => {
                const isDirectMatch = hoveredId === tile.id;
                const isFallbackMatch =
                  (hoveredId === "about" && tile.id === "work") ||
                  (hoveredId === "contact" && tile.id === "off-grid");
                const isActive = isDirectMatch || isFallbackMatch;
                const imgSrc =
                  isDirectMatch || isFallbackMatch ? asset(activeNavItem.previewImage) : asset(tile.image);

                return (
                  <div
                    key={tile.id}
                    className={`menu-preview-tile ${isActive ? "is-active" : ""}`}
                  >
                    <img src={imgSrc} alt="" loading="lazy" />
                    <span className="menu-preview-badge">
                      {isActive ? activeNavItem.previewTag : tile.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="menu-preview-meta">
              <span>{copy.localTimeLabel}</span>
              <strong>{clock} WIB · {siteMeta.locationCoords}</strong>
            </div>
          </div>
        </div>

        <div className="menu-footer">
          <span>{copy.directLinks}</span>
          <div className="menu-socials">
            <a href={`mailto:${siteMeta.email}`} tabIndex={open ? 0 : -1}>
              EMAIL ↗
            </a>
            <a href={siteMeta.githubUrl} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
              GITHUB ↗
            </a>
            <a href={siteMeta.linkedinUrl} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
              LINKEDIN ↗
            </a>
            <a href={siteMeta.whatsappUrl} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
              WHATSAPP ↗
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
