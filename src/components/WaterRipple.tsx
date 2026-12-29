import { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';

const CELL = 9;
const DAMPING = 0.992;
const MAX_ALPHA = 45;
const SENSITIVITY = 2.2;
const SIM_EVERY_N_FRAMES = 4;

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.trim().replace('#', '');
  const v = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(v, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function WaterRipple() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const accentRef = useRef<[number, number, number]>([167, 139, 250]);
  const shadeRef = useRef<[number, number, number]>([6, 6, 8]);
  const { theme } = useApp();

  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    accentRef.current = hexToRgb(styles.getPropertyValue('--accent').trim() || '#a78bfa');
    shadeRef.current =
      theme === 'dark' ? [6, 6, 8] : [224, 224, 218];
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let cols = 0;
    let rows = 0;
    let cur: Float32Array = new Float32Array(0);
    let prev: Float32Array = new Float32Array(0);
    let next: Float32Array = new Float32Array(0);
    let img: ImageData | null = null;
    let lastMove = 0;
    let lastAmbient = -12000;
    let frame = 0;
    let disposed = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width / CELL));
      const h = Math.max(1, Math.floor(rect.height / CELL));
      if (w === cols && h === rows) return;
      cols = w;
      rows = h;
      canvas.width = cols;
      canvas.height = rows;
      const size = cols * rows;
      cur = new Float32Array(size);
      prev = new Float32Array(size);
      next = new Float32Array(size);
      img = ctx.createImageData(cols, rows);
    };

    const disturb = (clientX: number, clientY: number, radius: number, strength: number) => {
      const cx = Math.floor(clientX / CELL);
      const cy = Math.floor(clientY / CELL);
      for (let y = Math.max(1, cy - radius); y <= Math.min(rows - 2, cy + radius); y++) {
        for (let x = Math.max(1, cx - radius); x <= Math.min(cols - 2, cx + radius); x++) {
          const d = Math.hypot(x - cx, y - cy);
          if (d <= radius) {
            const i = y * cols + x;
            const falloff = (1 - d / radius) * strength;
            cur[i] += falloff;
            prev[i] += falloff * 0.5;
          }
        }
      }
    };

    const ambientDrop = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const edge = Math.floor(Math.random() * 4);
      const off = Math.random() * Math.min(w, h) * 0.1;
      let x = 0;
      let y = 0;
      if (edge === 0) {
        x = Math.random() * w;
        y = -off;
      } else if (edge === 1) {
        x = Math.random() * w;
        y = h + off;
      } else if (edge === 2) {
        x = -off;
        y = Math.random() * h;
      } else {
        x = w + off;
        y = Math.random() * h;
      }
      const reach = Math.ceil(off / CELL) + 10;
      disturb(x, y, reach, 42);
    };

    const inHero = (e: PointerEvent) =>
      (e.target as HTMLElement | null)?.closest?.('.hero') != null;

    const onPointerMove = (e: PointerEvent) => {
      if (!inHero(e)) return;
      const now = performance.now();
      if (now - lastMove < 180) return;
      lastMove = now;
      disturb(e.clientX, e.clientY, 2, 12);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!inHero(e)) return;
      disturb(e.clientX, e.clientY, 3, 45);
    };

    const step = (time: number) => {
      if (disposed) return;
      if (document.hidden) {
        raf = requestAnimationFrame(step);
        return;
      }

      if (time - lastAmbient > 15000) {
        lastAmbient = time;
        ambientDrop();
      }

      frame++;
      if (frame % SIM_EVERY_N_FRAMES === 0) {
        for (let y = 1; y < rows - 1; y++) {
          let i = y * cols + 1;
          for (let x = 1; x < cols - 1; x++, i++) {
            next[i] =
              ((cur[i - 1] + cur[i + 1] + cur[i - cols] + cur[i + cols]) / 2 - prev[i]) *
              DAMPING;
          }
        }

        const t = prev;
        prev = cur;
        cur = next;
        next = t;
      }

      if (img) {
        const data = img.data;
        const [ar, ag, ab] = accentRef.current;
        const [br, bg_, bb] = shadeRef.current;
        for (let i = 0, p = 0; i < cur.length; i++, p += 4) {
          const v = cur[i];
          if (v >= 0) {
            data[p] = ar;
            data[p + 1] = ag;
            data[p + 2] = ab;
            data[p + 3] = Math.min(MAX_ALPHA, v * SENSITIVITY);
          } else {
            data[p] = br;
            data[p + 1] = bg_;
            data[p + 2] = bb;
            data[p + 3] = Math.min(MAX_ALPHA * 0.7, -v * SENSITIVITY);
          }
        }
        ctx.putImageData(img, 0, 0);
      }

      raf = requestAnimationFrame(step);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    raf = requestAnimationFrame(step);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return <canvas ref={canvasRef} className="water-ripple" aria-hidden="true" />;
}
