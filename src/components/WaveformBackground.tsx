"use client";

import { useEffect, useRef } from "react";

type Ribbon = {
  amp: number;
  freq: number;
  speed: number;
  offset: number;
  color1: [number, number, number];
  color2: [number, number, number];
  width: number;
  baseY: number;
};

const RIBBONS: Ribbon[] = [
  { amp: 34, freq: 0.0022, speed: 0.35, offset: 0, color1: [209, 164, 74], color2: [140, 74, 86], width: 2.4, baseY: 0.42 },
  { amp: 46, freq: 0.0016, speed: 0.22, offset: 2.1, color1: [180, 120, 70], color2: [120, 60, 75], width: 1.8, baseY: 0.55 },
  { amp: 22, freq: 0.0032, speed: 0.45, offset: 4.4, color1: [225, 190, 110], color2: [150, 90, 95], width: 1.3, baseY: 0.5 },
  { amp: 16, freq: 0.0045, speed: 0.28, offset: 1.2, color1: [200, 150, 80], color2: [110, 65, 75], width: 1, baseY: 0.65 },
];

export default function WaveformBackground({
  opacity = 1,
}: {
  /** Dial the whole background down for pages with dense foreground content. */
  opacity?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w: number, h: number, dpr: number;
    let animationId: number;
    let t = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas!.width = window.innerWidth * dpr;
      h = canvas!.height = window.innerHeight * dpr;
      canvas!.style.width = window.innerWidth + "px";
      canvas!.style.height = window.innerHeight + "px";
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    function draw() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      ctx!.fillStyle = "rgba(19,16,21,1)";
      ctx!.fillRect(0, 0, vw, vh);

      for (const r of RIBBONS) {
        const baseY = vh * r.baseY;
        ctx!.beginPath();
        for (let x = 0; x <= vw; x += 6) {
          const y =
            baseY +
            Math.sin(x * r.freq + t * r.speed + r.offset) * r.amp +
            Math.sin(x * r.freq * 2.3 + t * r.speed * 1.5) * r.amp * 0.3;
          if (x === 0) ctx!.moveTo(x, y);
          else ctx!.lineTo(x, y);
        }
        const grad = ctx!.createLinearGradient(0, 0, vw, 0);
        grad.addColorStop(0, `rgba(${r.color1.join(",")},0.05)`);
        grad.addColorStop(0.5, `rgba(${r.color1.join(",")},0.85)`);
        grad.addColorStop(1, `rgba(${r.color2.join(",")},0.05)`);
        ctx!.strokeStyle = grad;
        ctx!.lineWidth = r.width;
        ctx!.shadowColor = `rgba(${r.color1.join(",")},0.55)`;
        ctx!.shadowBlur = 8;
        ctx!.stroke();
        ctx!.shadowBlur = 0;
      }

      if (!prefersReducedMotion) t += 0.016;
      animationId = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 block pointer-events-none"
      style={{ opacity }}
      aria-hidden="true"
    />
  );
}
