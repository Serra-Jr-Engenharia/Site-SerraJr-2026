import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export type GridMotionVariant = "graph" | "blueprint" | "dots";

interface GridMotionLayerProps {
  /** Matches the underlying grid pattern: graph (24px lines), blueprint (20px tech dots), dots (32px dot grid) */
  variant?: GridMotionVariant;
  /** Grid cell pitch in CSS pixels (matches src/index.css background-size) */
  cellSize?: number;
  /** Controls trace & cell count for smaller containers vs full-page sections */
  density?: "subtle" | "compact";
  className?: string;
}

interface PulseCell {
  col: number;
  row: number;
  age: number;
  duration: number;
  tone: "blueprint" | "orange";
  maxAlpha: number;
}

interface GridTrace {
  /** Path vertices in grid coordinates (col, row) */
  points: Array<{ col: number; row: number }>;
  progress: number;
  speed: number;
  tone: "navy" | "orange";
  tailLength: number;
}

const DEFAULT_CELL_SIZE: Record<GridMotionVariant, number> = {
  graph: 24,
  blueprint: 20,
  dots: 32,
};

const BRAND_NAVY = "0, 24, 48"; // #001830
const BRAND_ORANGE = "255, 102, 0"; // #FF6600
const BRAND_BLUEPRINT = "175, 206, 238"; // Soft technical blueprint highlight

const DIRS = [
  { dc: 1, dr: 0 },
  { dc: -1, dr: 0 },
  { dc: 0, dr: 1 },
  { dc: 0, dr: -1 },
] as const;

function createTrace(cols: number, rows: number): GridTrace {
  const startCol = Math.floor(Math.random() * Math.max(1, cols));
  const startRow = Math.floor(Math.random() * Math.max(1, rows));
  const segments = 2 + Math.floor(Math.random() * 3); // 2 to 4 clean 90° turns
  const points: Array<{ col: number; row: number }> = [
    { col: startCol, row: startRow },
  ];

  let curCol = startCol;
  let curRow = startRow;
  let lastAxis: "h" | "v" | null = null;

  for (let s = 0; s < segments; s++) {
    const candidates = DIRS.filter((d) =>
      lastAxis === null
        ? true
        : lastAxis === "h"
          ? d.dc === 0
          : d.dr === 0,
    );
    const dir = candidates[Math.floor(Math.random() * candidates.length)];
    const steps = 3 + Math.floor(Math.random() * 6);
    const nextCol = Math.max(1, Math.min(cols - 1, curCol + dir.dc * steps));
    const nextRow = Math.max(1, Math.min(rows - 1, curRow + dir.dr * steps));

    if (nextCol !== curCol || nextRow !== curRow) {
      points.push({ col: nextCol, row: nextRow });
      lastAxis = nextCol !== curCol ? "h" : "v";
      curCol = nextCol;
      curRow = nextRow;
    }
  }

  return {
    points,
    progress: 0,
    speed: 0.0022 + Math.random() * 0.0018, // Calm, architectural pace
    tone: Math.random() < 0.42 ? "orange" : "navy",
    tailLength: 0.32 + Math.random() * 0.16,
  };
}

function createPulseCell(cols: number, rows: number): PulseCell {
  const isOrange = Math.random() < 0.3;
  return {
    col: Math.floor(Math.random() * Math.max(1, cols)),
    row: Math.floor(Math.random() * Math.max(1, rows)),
    age: 0,
    duration: 3800 + Math.random() * 3200,
    tone: isOrange ? "orange" : "blueprint",
    maxAlpha: isOrange ? 0.14 : 0.32,
  };
}

function getPolylineLength(
  points: Array<{ col: number; row: number }>,
  cell: number,
): number {
  let len = 0;
  for (let i = 1; i < points.length; i++) {
    len +=
      Math.hypot(
        points[i].col - points[i - 1].col,
        points[i].row - points[i - 1].row,
      ) * cell;
  }
  return len;
}

function samplePolyline(
  points: Array<{ col: number; row: number }>,
  cell: number,
  distance: number,
  offset: number,
): { x: number; y: number } {
  let remaining = Math.max(0, distance);
  for (let i = 1; i < points.length; i++) {
    const x0 = points[i - 1].col * cell + offset;
    const y0 = points[i - 1].row * cell + offset;
    const x1 = points[i].col * cell + offset;
    const y1 = points[i].row * cell + offset;
    const segLen = Math.hypot(x1 - x0, y1 - y0);
    if (remaining <= segLen || i === points.length - 1) {
      const t = segLen > 0 ? Math.min(1, remaining / segLen) : 0;
      return { x: x0 + (x1 - x0) * t, y: y0 + (y1 - y0) * t };
    }
    remaining -= segLen;
  }
  return { x: points[0].col * cell + offset, y: points[0].row * cell + offset };
}

const GridMotionLayer: React.FC<GridMotionLayerProps> = ({
  variant = "graph",
  cellSize,
  density = "subtle",
  className = "",
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();
  const pitch = cellSize ?? DEFAULT_CELL_SIZE[variant];
  const gridOffset = variant === "graph" ? 0 : pitch / 2;

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let cols = 1;
    let rows = 1;
    let rafId = 0;
    let isVisible = true;
    let lastTime = performance.now();

    const pointer = {
      active: false,
      targetX: -999,
      targetY: -999,
      x: -999,
      y: -999,
      alpha: 0,
    };

    const maxTraces = density === "compact" ? 2 : 4;
    const maxCells = density === "compact" ? 4 : 7;

    let traces: GridTrace[] = [];
    let cells: PulseCell[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.max(2, Math.floor(width / pitch));
      rows = Math.max(2, Math.floor(height / pitch));

      if (traces.length === 0) {
        traces = Array.from({ length: maxTraces }, () => {
          const tr = createTrace(cols, rows);
          tr.progress = Math.random();
          return tr;
        });
      }
      if (cells.length === 0) {
        cells = Array.from({ length: maxCells }, () => {
          const c = createPulseCell(cols, rows);
          c.age = Math.random() * c.duration;
          return c;
        });
      }
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          lastTime = performance.now();
        }
      },
      { threshold: 0.02 },
    );
    intersectionObserver.observe(canvas);

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.active = true;
        pointer.targetX = x;
        pointer.targetY = y;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const isFinePointer = window.matchMedia?.("(pointer: fine)").matches;
    if (isFinePointer) {
      window.addEventListener("mousemove", handlePointerMove, { passive: true });
      document.addEventListener("mouseleave", handlePointerLeave);
    }

    const draw = (now: number) => {
      rafId = window.requestAnimationFrame(draw);
      if (!isVisible) return;

      const dt = Math.min(50, Math.max(0, now - lastTime));
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // 1. Softly breathing engineering grid cells (very sparse & calm)
      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        cell.age += dt;
        if (cell.age >= cell.duration) {
          cells[i] = createPulseCell(cols, rows);
          continue;
        }
        const t = cell.age / cell.duration;
        const ease = Math.sin(t * Math.PI);
        const alpha = ease * ease * cell.maxAlpha;

        const x = cell.col * pitch + gridOffset;
        const y = cell.row * pitch + gridOffset;

        if (variant === "graph") {
          ctx.fillStyle =
            cell.tone === "orange"
              ? `rgba(${BRAND_ORANGE}, ${alpha.toFixed(3)})`
              : `rgba(${BRAND_BLUEPRINT}, ${alpha.toFixed(3)})`;
          ctx.fillRect(x + 1, y + 1, pitch - 1, pitch - 1);

          ctx.strokeStyle =
            cell.tone === "orange"
              ? `rgba(${BRAND_ORANGE}, ${(alpha * 1.4).toFixed(3)})`
              : `rgba(${BRAND_NAVY}, ${(alpha * 0.45).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(x + 0.5, y + 0.5, pitch, pitch);
        } else {
          // On dot-grid / blueprint-bg: soft expanding intersection ring + square node
          const cx = x;
          const cy = y;
          const color = cell.tone === "orange" ? BRAND_ORANGE : BRAND_NAVY;
          const ringRadius = 3 + ease * 7;

          ctx.beginPath();
          ctx.arc(cx, cy, ringRadius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${color}, ${(alpha * 0.9).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.fillStyle = `rgba(${color}, ${(alpha * 1.5).toFixed(3)})`;
          ctx.fillRect(cx - 2, cy - 2, 4, 4);
        }
      }

      // 2. Orthogonal blueprint signal traces gliding along exact grid lines
      for (let i = 0; i < traces.length; i++) {
        const trace = traces[i];
        trace.progress += trace.speed * (dt / 16.67);

        if (trace.progress >= 1 + trace.tailLength) {
          traces[i] = createTrace(cols, rows);
          continue;
        }

        const totalLen = getPolylineLength(trace.points, pitch);
        if (totalLen <= 0) continue;

        const headDist = Math.min(1, trace.progress) * totalLen;
        const tailDist = Math.max(0, trace.progress - trace.tailLength) * totalLen;
        if (headDist <= tailDist) continue;

        const fadeIn = Math.min(1, trace.progress / 0.15);
        const fadeOut =
          trace.progress > 1
            ? Math.max(0, 1 - (trace.progress - 1) / trace.tailLength)
            : 1;
        const baseAlpha =
          (trace.tone === "orange" ? 0.34 : 0.2) * fadeIn * fadeOut;
        const rgb = trace.tone === "orange" ? BRAND_ORANGE : BRAND_NAVY;

        // Draw segmented orthogonal trace from tailDist to headDist
        const steps = 16;
        const span = headDist - tailDist;
        for (let s = 0; s < steps; s++) {
          const d0 = tailDist + (span * s) / steps;
          const d1 = tailDist + (span * (s + 1)) / steps;
          const p0 = samplePolyline(trace.points, pitch, d0, gridOffset);
          const p1 = samplePolyline(trace.points, pitch, d1, gridOffset);
          const segAlpha = baseAlpha * ((s + 1) / steps);

          ctx.beginPath();
          ctx.moveTo(p0.x + 0.5, p0.y + 0.5);
          ctx.lineTo(p1.x + 0.5, p1.y + 0.5);
          ctx.strokeStyle = `rgba(${rgb}, ${segAlpha.toFixed(3)})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        // Crisp neo-brutalist square pulse head
        if (trace.progress <= 1) {
          const head = samplePolyline(trace.points, pitch, headDist, gridOffset);
          ctx.fillStyle = `rgba(${rgb}, ${(baseAlpha * 1.9).toFixed(3)})`;
          ctx.fillRect(head.x - 2, head.y - 2, 5, 5);
        }
      }

      // 3. Subtle cursor-reactive CAD crosshair & adjacent grid intersection glow
      pointer.alpha += ((pointer.active ? 1 : 0) - pointer.alpha) * 0.1;
      if (pointer.alpha > 0.01) {
        if (pointer.x < 0) {
          pointer.x = pointer.targetX;
          pointer.y = pointer.targetY;
        } else {
          pointer.x += (pointer.targetX - pointer.x) * 0.22;
          pointer.y += (pointer.targetY - pointer.y) * 0.22;
        }

        const snapCol = Math.round((pointer.x - gridOffset) / pitch);
        const snapRow = Math.round((pointer.y - gridOffset) / pitch);

        // Soft highlight of the snapped grid cell on graph paper
        if (variant === "graph") {
          const cellX = Math.floor(pointer.x / pitch) * pitch;
          const cellY = Math.floor(pointer.y / pitch) * pitch;
          ctx.fillStyle = `rgba(${BRAND_ORANGE}, ${(0.075 * pointer.alpha).toFixed(3)})`;
          ctx.fillRect(cellX + 1, cellY + 1, pitch - 1, pitch - 1);
        }

        // Subtle neighboring grid ticks within 3 cells
        const radiusCells = 3;
        for (let dc = -radiusCells; dc <= radiusCells; dc++) {
          for (let dr = -radiusCells; dr <= radiusCells; dr++) {
            const nx = (snapCol + dc) * pitch + gridOffset;
            const ny = (snapRow + dr) * pitch + gridOffset;
            const dist = Math.hypot(nx - pointer.x, ny - pointer.y);
            const maxDist = pitch * (radiusCells + 0.5);
            if (dist > maxDist) continue;

            const falloff = (1 - dist / maxDist) * pointer.alpha;
            const isClosest = dc === 0 && dr === 0;
            ctx.strokeStyle = isClosest
              ? `rgba(${BRAND_ORANGE}, ${(0.55 * falloff).toFixed(3)})`
              : `rgba(${BRAND_NAVY}, ${(0.22 * falloff).toFixed(3)})`;
            ctx.lineWidth = isClosest ? 1.5 : 1;

            const arm = isClosest ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(nx - arm + 0.5, ny + 0.5);
            ctx.lineTo(nx + arm + 0.5, ny + 0.5);
            ctx.moveTo(nx + 0.5, ny - arm + 0.5);
            ctx.lineTo(nx + 0.5, ny + arm + 0.5);
            ctx.stroke();
          }
        }
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      if (isFinePointer) {
        window.removeEventListener("mousemove", handlePointerMove);
        document.removeEventListener("mouseleave", handlePointerLeave);
      }
    };
  }, [reducedMotion, pitch, gridOffset, variant, density]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full z-0 ${className}`}
    />
  );
};

export default GridMotionLayer;
