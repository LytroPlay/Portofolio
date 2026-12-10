import type { PortfolioCopy } from "../data/content";
import { siteMeta } from "../data/site";
import { asset } from "../lib/asset";

interface OffGridGalleryProps {
  copy: PortfolioCopy["offGrid"];
}

const EXIF_SPECS = [
  "24mm · f/2.0 · 1/500s · ISO 200",
  "28mm · f/2.4 · 1/1000s · ISO 100",
  "35mm · f/1.8 · 1/320s · ISO 400",
];

export function OffGridGallery({ copy }: OffGridGalleryProps) {
  const [heroPhoto, secondPhoto, thirdPhoto] = copy.photos;

  return (
    <section className="section-light" id="off-grid" aria-labelledby="offgrid-heading">
      <div className="container">
        <div className="section-header" data-reveal data-anim="mask">
          <div>
            <p className="section-eyebrow">{copy.eyebrow}</p>
            <h2 className="section-title" id="offgrid-heading">
              {copy.titleLine1} <em className="serif-italic">{copy.titleItalic}</em>
            </h2>
          </div>
          <p className="section-intro">{copy.body}</p>
        </div>

        <div className="offgrid-rows">
          <div className="offgrid-row offgrid-row-top">
            <figure
              className="journal-card"
              style={{ margin: 0 }}
              data-reveal
              data-anim="shutter"
              data-cursor="FRAME 01"
            >
              <div className="journal-media journal-media-hero">
                <span className="journal-coords">{heroPhoto.coords}</span>
                <div className="viewfinder-hud" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <span>{EXIF_SPECS[0]}</span>
                </div>
                <img
                  src={asset(heroPhoto.image)}
                  alt={heroPhoto.alt}
                  loading="lazy"
                  decoding="async"
                  data-parallax="0.025"
                />
              </div>
              <figcaption className="journal-caption">
                <div className="journal-caption-top">
                  <h3>{heroPhoto.title}</h3>
                  <span>{heroPhoto.location}</span>
                </div>
                <p>{heroPhoto.note}</p>
              </figcaption>
            </figure>

            <figure
              className="journal-card"
              style={{ margin: 0 }}
              data-reveal
              data-anim="shutter"
              data-delay="1"
              data-cursor="FRAME 02"
            >
              <div className="journal-media journal-media-side">
                <span className="journal-coords">{secondPhoto.coords}</span>
                <div className="viewfinder-hud" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <span>{EXIF_SPECS[1]}</span>
                </div>
                <img
                  src={asset(secondPhoto.image)}
                  alt={secondPhoto.alt}
                  loading="lazy"
                  decoding="async"
                  data-parallax="-0.025"
                />
              </div>
              <figcaption className="journal-caption">
                <div className="journal-caption-top">
                  <h3>{secondPhoto.title}</h3>
                  <span>{secondPhoto.location}</span>
                </div>
                <p>{secondPhoto.note}</p>
              </figcaption>
            </figure>
          </div>

          <div className="offgrid-row offgrid-row-bottom">
            <div className="offgrid-note-box" data-reveal data-anim="wipe">
              <div>
                <p className="section-eyebrow" style={{ marginBottom: "14px" }}>
                  FIELD NOTES // EXPLORATION
                </p>
                <p className="offgrid-note-lead">{copy.body}</p>
              </div>
              <div className="offgrid-waypoints">
                <div>
                  <span>HOME BASE</span>
                  <strong>SOUTH JAKARTA · {siteMeta.locationCoords}</strong>
                </div>
                <div>
                  <span>ROUTE LOG</span>
                  <strong>SHIRAKAWA-GO → KYOTO → SHIBUYA → JAKARTA</strong>
                </div>
              </div>
            </div>

            <figure
              className="journal-card"
              style={{ margin: 0 }}
              data-reveal
              data-anim="shutter"
              data-delay="1"
              data-cursor="FRAME 03"
            >
              <div className="journal-media journal-media-wide">
                <span className="journal-coords">{thirdPhoto.coords}</span>
                <div className="viewfinder-hud" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <span>{EXIF_SPECS[2]}</span>
                </div>
                <img
                  src={asset(thirdPhoto.image)}
                  alt={thirdPhoto.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: "center 42%" }}
                  data-parallax="0.025"
                />
              </div>
              <figcaption className="journal-caption">
                <div className="journal-caption-top">
                  <h3>{thirdPhoto.title}</h3>
                  <span>{thirdPhoto.location}</span>
                </div>
                <p>{thirdPhoto.note}</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
