interface RadialNode {
  label: string;
  sub?: string;
}

export function RadialDiagram({
  center,
  centerSub,
  nodes,
  rotationDeg = 0,
}: {
  center: string;
  centerSub?: string;
  nodes: RadialNode[];
  rotationDeg?: number;
}) {
  const size = 440;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 150;
  const nodeW = 124;
  const nodeH = 46;
  const centerW = 200;
  const centerH = 60;
  const count = nodes.length;

  const pts = nodes.map((_, i) => {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2 + (rotationDeg * Math.PI) / 180;
    return { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) };
  });

  const ringLinks = pts.map((p, i) => {
    const q = pts[(i + 1) % count];
    const mx = (p.x + q.x) / 2 - cx;
    const my = (p.y + q.y) / 2 - cy;
    const len = Math.hypot(mx, my) || 1;
    const bulge = 58;
    const k = (radius + bulge) / len;
    const cpx = cx + mx * k;
    const cpy = cy + my * k;
    return { d: `M ${p.x} ${p.y} Q ${cpx} ${cpy} ${q.x} ${q.y}`, p, cpx, cpy, q };
  });

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  const include = (x: number, y: number) => {
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  };

  for (const p of pts) {
    include(p.x - nodeW / 2, p.y - nodeH / 2);
    include(p.x + nodeW / 2, p.y + nodeH / 2);
  }
  for (const l of ringLinks) {
    const midX = 0.25 * l.p.x + 0.5 * l.cpx + 0.25 * l.q.x;
    const midY = 0.25 * l.p.y + 0.5 * l.cpy + 0.25 * l.q.y;
    include(midX, midY);
  }
  include(cx - centerW / 2, cy - centerH / 2);
  include(cx + centerW / 2, cy + centerH / 2);

  const pad = 14;
  const vbX = minX - pad;
  const vbY = minY - pad;
  const vbW = maxX - minX + pad * 2;
  const vbH = maxY - minY + pad * 2;

  return (
    <svg
      className="rd-svg"
      viewBox={`${vbX} ${vbY} ${vbW} ${vbH}`}
      role="img"
      aria-label={`${center} radial diagram: ${nodes.map((n) => n.label).join(', ')}`}
    >
      <title>{`${center} radial diagram: ${nodes.map((n) => n.label).join(', ')}`}</title>
      {ringLinks.map((l, i) => (
        <path key={`ring-${i}`} className="rd-ring" d={l.d} />
      ))}
      {pts.map((p, i) => (
        <line key={`spoke-${i}`} className="rd-spoke" x1={cx} y1={cy} x2={p.x} y2={p.y} />
      ))}
      {pts.map((p, i) => (
        <g key={`node-${i}`}>
          <rect
            className="rd-node-rect"
            x={p.x - nodeW / 2}
            y={p.y - nodeH / 2}
            width={nodeW}
            height={nodeH}
            rx={10}
          />
          {nodes[i].sub ? (
            <>
              <text className="rd-label" x={p.x} y={p.y - 7}>
                {nodes[i].label}
              </text>
              <text className="rd-sub" x={p.x} y={p.y + 13}>
                {nodes[i].sub}
              </text>
            </>
          ) : (
            <text className="rd-label rd-label-center" x={p.x} y={p.y + 4}>
              {nodes[i].label}
            </text>
          )}
        </g>
      ))}
      <rect
        className="rd-center-rect"
        x={cx - centerW / 2}
        y={cy - centerH / 2}
        width={centerW}
        height={centerH}
        rx={12}
      />
      <text className="rd-center-label" x={cx} y={centerSub ? cy - 8 : cy + 4}>
        {center}
      </text>
      {centerSub && (
        <text className="rd-sub rd-center-sub" x={cx} y={cy + 14}>
          {centerSub}
        </text>
      )}
    </svg>
  );
}
