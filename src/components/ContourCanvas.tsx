import { useEffect, useRef } from "react";

interface ContourCanvasProps {
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Neural-Batik Topographic Contours:
 * Blends ML loss-landscape contour lines with soft Nusantara Megamendung cloud wave geometry.
 */
export function ContourCanvas({ tone = "light", className = "" }: ContourCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = true;
    const pointer = { x: 0.55, y: 0.42, tx: 0.55, ty: 0.42 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.tx = (e.clientX - rect.left) / rect.width;
      pointer.ty = (e.clientY - rect.top) / rect.height;
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      const t = reduced ? 0 : time * 0.00028;
      const lines = 11;
      const baseStroke = tone === "light" ? "rgba(13, 14, 16, 0.075)" : "rgba(242, 240, 234, 0.065)";
      const accentStroke = tone === "light" ? "rgba(255, 77, 28, 0.24)" : "rgba(255, 77, 28, 0.28)";

      for (let i = 0; i < lines; i++) {
        const ratio = i / (lines - 1);
        const yBase = height * (0.08 + ratio * 0.84);
        const isAccent = i === 3 || i === 7;

        ctx.beginPath();
        ctx.strokeStyle = isAccent ? accentStroke : baseStroke;
        ctx.lineWidth = isAccent ? 1.35 : 1;

        const steps = 42;
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = u * width;

          // Layered Megamendung-like rolling harmonic waves + loss contour undulation
          const wave1 = Math.sin(u * Math.PI * 2.6 + t + i * 0.55) * (20 + i * 2.2);
          const wave2 = Math.cos(u * Math.PI * 5.2 - t * 1.3 + i * 0.9) * 9;
          const dx = u - pointer.x;
          const dy = yBase / height - pointer.y;
          const dist = Math.hypot(dx, dy);
          const repel = Math.exp(-dist * dist * 8.5) * 34 * (dy >= 0 ? 1 : -1);

          const y = yBase + wave1 + wave2 + repel;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const loop = (now: number) => {
      if (visible) drawFrame(now);
      if (!reduced) raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 },
    );
    io.observe(canvas);

    resize();
    drawFrame(0);
    if (!reduced) raf = requestAnimationFrame(loop);

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [tone]);

  return <canvas ref={canvasRef} className={`contour-canvas ${className}`} aria-hidden="true" />;
}
