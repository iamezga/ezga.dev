import { WaterRipple } from './WaterRipple';

export function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="glow glow-1" />
      <div className="glow glow-2" />
      <WaterRipple />
    </div>
  );
}
