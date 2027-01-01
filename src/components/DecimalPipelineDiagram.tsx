const NODES = [
    { x: 30, title: 'Numeric / String Input', sub: 'raw values & dates' },
    { x: 210, title: 'Exact Decimal Parser', sub: 'scaled int · BigInt' },
    { x: 390, title: 'Numerical Solver', sub: 'Newton-Raphson · Brent' },
    { x: 570, title: 'Deterministic Rounding', sub: 'Half-Even default' },
    { x: 750, title: 'Typed Result', sub: 'number · schedule[]' },
];

const NODE_W = 160;
const NODE_H = 54;
const NODE_Y = 36;
const CY = NODE_Y + NODE_H / 2;

const FLOAT_BOX = { x: 60, y: 156, w: 400, h: 78 };
const DEC_BOX = { x: 500, y: 156, w: 400, h: 78 };

export function DecimalPipelineDiagram() {
    return (
        <svg
            className="rl-svg dp-svg"
            viewBox="0 0 960 250"
            role="img"
            aria-label="Decimal pipeline: input parsed into exact decimal arithmetic, solved numerically, deterministically rounded and returned as typed results — versus native IEEE 754 float drift"
        >
            <title>Decimal pipeline: input parsed into exact decimal arithmetic, solved numerically, deterministically rounded and returned as typed results — versus native IEEE 754 float drift</title>
            <defs>
                <marker
                    id="dp-arrow"
                    viewBox="0 0 8 8"
                    refX="7"
                    refY="4"
                    markerWidth="7"
                    markerHeight="7"
                    orient="auto-start-reverse"
                >
                    <path d="M0 0 L8 4 L0 8 z" className="rl-arrowhead" />
                </marker>
            </defs>

            {NODES.slice(0, -1).map((n, i) => {
                const next = NODES[i + 1];
                return (
                    <path
                        key={`arrow-${i}`}
                        className="rl-arrow-line"
                        d={`M ${n.x + NODE_W} ${CY} H ${next.x - 4}`}
                        markerEnd="url(#dp-arrow)"
                    />
                );
            })}

            <path className="dm-edge" d={`M ${NODES[0].x + NODE_W / 2} ${NODE_Y + NODE_H} L ${FLOAT_BOX.x + FLOAT_BOX.w / 2} ${FLOAT_BOX.y}`} />
            <path className="rl-arrow-line" d={`M ${NODES[1].x + NODE_W / 2} ${NODE_Y + NODE_H} L ${DEC_BOX.x + DEC_BOX.w / 2} ${DEC_BOX.y}`} markerEnd="url(#dp-arrow)" />

            <g>
                <rect className="rl-badge-rect rl-badge-deny" x={FLOAT_BOX.x} y={FLOAT_BOX.y} width={FLOAT_BOX.w} height={FLOAT_BOX.h} rx={10} />
                <text className="rd-label" x={FLOAT_BOX.x + FLOAT_BOX.w / 2} y={FLOAT_BOX.y + 26}>
                    IEEE 754 · float64
                </text>
                <text className="rd-sub" x={FLOAT_BOX.x + FLOAT_BOX.w / 2} y={FLOAT_BOX.y + 46}>
                    0.1 + 0.2 = 0.30000000000000004
                </text>
                <text className="rd-sub" x={FLOAT_BOX.x + FLOAT_BOX.w / 2} y={FLOAT_BOX.y + 64}>
                    drift compounds over 360 periods
                </text>
            </g>

            <g>
                <rect className="rd-center-rect" x={DEC_BOX.x} y={DEC_BOX.y} width={DEC_BOX.w} height={DEC_BOX.h} rx={10} />
                <text className="rd-center-label" x={DEC_BOX.x + DEC_BOX.w / 2} y={DEC_BOX.y + 26}>
                    Exact Decimal Core
                </text>
                <text className="rd-sub rd-center-sub" x={DEC_BOX.x + DEC_BOX.w / 2} y={DEC_BOX.y + 46}>
                    0.1 + 0.2 = 0.3 — exact
                </text>
                <text className="rd-sub rd-center-sub" x={DEC_BOX.x + DEC_BOX.w / 2} y={DEC_BOX.y + 64}>
                    zero drift · Half-Even rounding
                </text>
            </g>

            {NODES.map((n, i) => (
                <g key={n.title}>
                    <rect
                        className={i === NODES.length - 1 ? 'rd-center-rect' : 'rd-node-rect'}
                        x={n.x}
                        y={NODE_Y}
                        width={NODE_W}
                        height={NODE_H}
                        rx={10}
                    />
                    <text className={i === NODES.length - 1 ? 'rd-center-label' : 'rd-label'} x={n.x + NODE_W / 2} y={NODE_Y + 24}>
                        {n.title}
                    </text>
                    <text className="rd-sub" x={n.x + NODE_W / 2} y={NODE_Y + 42}>
                        {n.sub}
                    </text>
                </g>
            ))}
        </svg>
    );
}
