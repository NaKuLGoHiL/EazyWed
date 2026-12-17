"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

const COLORS = ["#d53863", "#f3c6cf", "#c9a25e", "#eadfcf", "#e9a3b4"];
const DURATION = 1200;

/** A brief, gentle shower of petals (canvas). Skipped for reduced motion. */
export function PetalBurst() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reduced) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const petals = Array.from({ length: 42 }, () => ({
      x: width / 2 + (Math.random() - 0.5) * 80,
      y: height * 0.35,
      vx: (Math.random() - 0.5) * 7,
      vy: -Math.random() * 7 - 3,
      r: Math.random() * 5 + 4,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));

    let frame = 0;
    const start = performance.now();
    function tick(now: number) {
      const t = (now - start) / DURATION;
      ctx!.clearRect(0, 0, width, height);
      ctx!.globalAlpha = Math.max(0, 1 - t * t);
      for (const p of petals) {
        p.vy += 0.22;
        p.vx *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx!.save();
        ctx!.translate(p.x, p.y);
        ctx!.rotate(p.rot);
        ctx!.fillStyle = p.color;
        ctx!.beginPath();
        ctx!.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.restore();
      }
      if (t < 1) frame = requestAnimationFrame(tick);
      else ctx!.clearRect(0, 0, width, height);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
