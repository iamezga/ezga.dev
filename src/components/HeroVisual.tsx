import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import type { MotionValue } from 'motion/react';
import { Monogram } from './Monogram';

const Scene3D = lazy(() => import('./Scene3D'));

interface HeroVisualProps {
  progress?: MotionValue<number>;
}

export function HeroVisual({ progress }: HeroVisualProps) {
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  // Mount the WebGL scene only after first paint / idle time so it doesn't
  // block the main thread during initial load (TBT).
  useEffect(() => {
    const show = () => setReady(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(show, { timeout: 1600 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(show, 1200);
    return () => clearTimeout(id);
  }, []);

  // Pause the render loop while the hero is out of the viewport.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="hero-visual" ref={rootRef}>
      <div className="scene3d">
        {ready && (
          <Suspense fallback={null}>
            <Scene3D progress={progress} frameloop={inView ? 'always' : 'demand'} />
          </Suspense>
        )}
      </div>
      <div className="monogram-wrap">
        <Monogram />
      </div>
    </div>
  );
}
