"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const CELL_SIZE = 28;
const GRID_LINE_ALPHA = 0.035;

export function PixelMatrixBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let lastAmbientTime = 0;

    // Sparse map of cell index -> current opacity intensity (0..1)
    const activeCells = new Map<number, number>();

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      cols = Math.ceil(width / CELL_SIZE);
      rows = Math.ceil(height / CELL_SIZE);
      activeCells.clear();

      if (prefersReducedMotion) {
        drawStaticGrid();
      }
    };

    const drawStaticGrid = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = `rgba(255, 255, 255, ${GRID_LINE_ALPHA})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += CELL_SIZE) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += CELL_SIZE) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();
    };

    const igniteCell = (col: number, row: number, strength: number) => {
      if (col < 0 || row < 0 || col >= cols || row >= rows) return;
      const idx = row * cols + col;
      const prev = activeCells.get(idx) ?? 0;
      if (strength > prev) {
        activeCells.set(idx, strength);
      }
    };

    const onPointerMove = (e: MouseEvent) => {
      if (prefersReducedMotion || !isVisible) return;
      const rect = parent.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

      const cx = Math.floor(x / CELL_SIZE);
      const cy = Math.floor(y / CELL_SIZE);

      // Core cursor pixel + crisp surrounding step falloff
      igniteCell(cx, cy, 0.22);
      igniteCell(cx - 1, cy, 0.09);
      igniteCell(cx + 1, cy, 0.09);
      igniteCell(cx, cy - 1, 0.09);
      igniteCell(cx, cy + 1, 0.09);
      igniteCell(cx - 1, cy - 1, 0.045);
      igniteCell(cx + 1, cy - 1, 0.045);
      igniteCell(cx - 1, cy + 1, 0.045);
      igniteCell(cx + 1, cy + 1, 0.045);
    };

    const renderFrame = (now: number) => {
      if (!isVisible) return;

      // Subtle ambient twinkle so mobile/touch viewports stay gently alive
      if (now - lastAmbientTime > 240 && cols > 0 && rows > 0) {
        lastAmbientTime = now;
        const randCol = Math.floor(Math.random() * cols);
        const randRow = Math.floor(Math.random() * rows);
        igniteCell(randCol, randRow, 0.055 + Math.random() * 0.03);
      }

      drawStaticGrid();

      for (const [idx, intensity] of activeCells.entries()) {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const x = col * CELL_SIZE + 1;
        const y = row * CELL_SIZE + 1;

        ctx.fillStyle = `rgba(255, 255, 255, ${intensity.toFixed(4)})`;
        ctx.fillRect(x, y, CELL_SIZE - 1, CELL_SIZE - 1);

        const next = intensity * 0.92;
        if (next < 0.004) {
          activeCells.delete(idx);
        } else {
          activeCells.set(idx, next);
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(parent);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        isVisible = visible;
        if (!prefersReducedMotion && visible && !rafId) {
          rafId = window.requestAnimationFrame(renderFrame);
        } else if (!visible && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(parent);

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (finePointer.matches && !prefersReducedMotion) {
      window.addEventListener("mousemove", onPointerMove, { passive: true });
    }

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onPointerMove);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
