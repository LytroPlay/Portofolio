import { useEffect, useRef } from "react";

interface MarqueeStripProps {
  items: string[];
}

/**
 * Velocity-reactive kinetic ticker: subtly tilts and surges in response to real scroll velocity.
 */
export function MarqueeStrip({ items }: MarqueeStripProps) {
  const bandRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = bandRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lastY = window.scrollY;
    let vel = 0;
    let raf = 0;

    const tick = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastY;
      lastY = currentY;
      vel += (delta - vel) * 0.14;

      const skew = Math.max(-7, Math.min(7, vel * -0.16));
      const shift = Math.max(-42, Math.min(42, vel * -0.8));
      el.style.setProperty("--marquee-skew", `${skew.toFixed(2)}deg`);
      el.style.setProperty("--marquee-shift", `${shift.toFixed(1)}px`);

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={bandRef} className="marquee-band" aria-hidden="true">
      <div className="marquee-velocity-wrap">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div className="marquee-group" key={dup}>
              {items.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  style={{ display: "inline-flex", alignItems: "center", gap: "28px" }}
                >
                  <span className="marquee-item">{item}</span>
                  <span className="marquee-star">✳</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
