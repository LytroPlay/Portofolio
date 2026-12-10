import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const pillRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reduced) return;

    let raf = 0;
    const pos = { x: -120, y: -120, tx: -120, ty: -120 };

    const tick = () => {
      pos.x += (pos.tx - pos.x) * 0.22;
      pos.y += (pos.ty - pos.y) * 0.22;
      if (pillRef.current) {
        pillRef.current.style.setProperty("--cx", `${(pos.x + 18).toFixed(1)}px`);
        pillRef.current.style.setProperty("--cy", `${(pos.y + 18).toFixed(1)}px`);
      }
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      pos.tx = e.clientX;
      pos.ty = e.clientY;
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      if (target && target.dataset.cursor) {
        setLabel(target.dataset.cursor);
        setActive(true);
      } else {
        setActive(false);
      }
    };

    const onLeave = () => setActive(false);

    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onLeave, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onLeave);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={pillRef}
      className={`cursor-pill ${active ? "is-active" : ""}`}
      aria-hidden="true"
    >
      {label}
    </div>
  );
}
