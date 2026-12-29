import { Suspense, lazy } from 'react';
import type { MotionValue } from 'motion/react';
import { Monogram } from './Monogram';

const Scene3D = lazy(() => import('./Scene3D'));

interface HeroVisualProps {
  progress?: MotionValue<number>;
}

export function HeroVisual({ progress }: HeroVisualProps) {
  return (
    <div className="hero-visual">
      <div className="scene3d">
        <Suspense fallback={null}>
          <Scene3D progress={progress} />
        </Suspense>
      </div>
      <div className="monogram-wrap">
        <Monogram />
      </div>
    </div>
  );
}
