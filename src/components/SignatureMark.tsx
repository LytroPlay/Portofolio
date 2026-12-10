import type { CSSProperties } from "react";

interface SignatureMarkProps {
  className?: string;
  /** Optional 0..1 progress override (used by scroll-scrubbed Iron Man HUD intro) */
  scrubbed?: boolean;
  /** Adds subtle vermilion neon aura for dark HUD presentation */
  glow?: boolean;
  style?: CSSProperties;
}

/**
 * Refined calligraphic SVG recreation of Mufli Agnal Noorshodiq's handwritten signature:
 * Sweeping diagonal M-stem -> double-arch M -> tight rhythmic cursive -> high-right loop -> sharp horizontal tail.
 * Uses pathLength="1" for exact 0..1 scroll scrubbing and CSS draw animations.
 */
export function SignatureMark({
  className = "",
  scrubbed = false,
  glow = false,
  style,
}: SignatureMarkProps) {
  return (
    <svg
      className={`signature-svg ${scrubbed ? "is-scrubbed" : ""} ${glow ? "is-glow" : ""} ${className}`}
      viewBox="0 0 280 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={style}
    >
      {glow && (
        <defs>
          <filter id="sig-neon" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      )}

      {/* Subtle Vermilion energy under-stroke matching the signature's dramatic angle */}
      <path
        className="signature-trail"
        pathLength={1}
        d="M 28 84 C 46 58, 62 34, 72 24 L 46 98 C 56 68, 68 38, 79 25 C 88 21, 93 48, 97 65 C 102 52, 109 39, 117 42 C 125 46, 114 78, 102 103 C 110 96, 121 86, 126 89 C 130 92, 115 103, 121 105 C 127 107, 138 92, 143 96 C 146 99, 134 108, 142 106 C 164 100, 198 84, 214 63 C 224 49, 210 38, 196 42 C 179 47, 169 78, 159 116 L 234 116"
        stroke="var(--signal)"
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={glow ? 0.45 : 0.2}
      />

      {/* Primary crisp calligraphic fountain-pen signature */}
      <path
        className="signature-path"
        pathLength={1}
        d="M 28 84 C 46 58, 62 34, 72 24 L 46 98 C 56 68, 68 38, 79 25 C 88 21, 93 48, 97 65 C 102 52, 109 39, 117 42 C 125 46, 114 78, 102 103 C 110 96, 121 86, 126 89 C 130 92, 115 103, 121 105 C 127 107, 138 92, 143 96 C 146 99, 134 108, 142 106 C 164 100, 198 84, 214 63 C 224 49, 210 38, 196 42 C 179 47, 169 78, 159 116 L 234 116"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={glow ? "url(#sig-neon)" : undefined}
      />

      {/* Decisive Electric Vermilion accent flourish under the finishing tail */}
      <path
        className="signature-underline"
        pathLength={1}
        d="M 154 125 L 240 125"
        stroke="var(--signal)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle className="signature-dot" cx="248" cy="116" r="3" fill="var(--signal)" />
    </svg>
  );
}
