const MAIN_NODES = [
    { x: 30, w: 175, title: 'Cash Flows + Dates', sub: 'initial guess rate', accent: false },
    { x: 255, w: 205, title: 'Newton-Raphson Loop', sub: "f(r) / f'(r) iterations", accent: false },
    { x: 515, w: 175, title: '|f(r)| < tolerance?', sub: 'check sign & derivative', accent: false },
    { x: 745, w: 145, title: 'SolverResult', sub: "status: 'converged'", accent: true },
];

const MAIN_Y = 45;
const MAIN_H = 60;
const MAIN_CY = MAIN_Y + MAIN_H / 2;

const FB_NODE = { x: 460, y: 165, w: 230, h: 60 };
const FB_CY = FB_NODE.y + FB_NODE.h / 2;
const FB_RESULT = { x: 745, y: 165, w: 145, h: 60 };

export function XirrSolverDiagram() {
    return (
        <svg
            className="rl-svg xs-svg"
            viewBox="0 0 920 260"
            role="img"
            aria-label="XIRR solver convergence pipeline: cash flows enter Newton-Raphson iteration, a tolerance check either converges to a SolverResult or falls back to a bounded bisection/Brent solver that never returns silent NaN"
        >
            <title>XIRR solver convergence pipeline: cash flows enter Newton-Raphson iteration, a tolerance check either converges to a SolverResult or falls back to a bounded bisection/Brent solver that never returns silent NaN</title>
            <defs>
                <marker
                    id="xs-arrow"
                    viewBox="0 0 8 8"
                    refX="7"
                    refY="4"
                    markerWidth="7"
                    markerHeight="7"
                    orient="auto-start-reverse"
                >
                    <path d="M0 0 L8 4 L0 8 z" className="rl-arrowhead" />
                </marker>
                <marker
                    id="xs-arrow-amber"
                    viewBox="0 0 8 8"
                    refX="7"
                    refY="4"
                    markerWidth="7"
                    markerHeight="7"
                    orient="auto-start-reverse"
                >
                    <path d="M0 0 L8 4 L0 8 z" className="xs-arrowhead-amber" />
                </marker>
            </defs>

            {MAIN_NODES.slice(0, -1).map((n, i) => {
                const next = MAIN_NODES[i + 1];
                return (
                    <path
                        key={`arrow-${i}`}
                        className="rl-arrow-line"
                        d={`M ${n.x + n.w} ${MAIN_CY} H ${next.x - 4}`}
                        markerEnd="url(#xs-arrow)"
                    />
                );
            })}

            <path
                className="xs-fb-line"
                d={`M ${MAIN_NODES[2].x + MAIN_NODES[2].w / 2} ${MAIN_Y + MAIN_H} V 140 H ${FB_NODE.x + FB_NODE.w / 2} V ${FB_NODE.y - 4}`}
                markerEnd="url(#xs-arrow-amber)"
            />
            <text className="xs-fb-label" x={FB_NODE.x + FB_NODE.w / 2 + 14} y={132}>
                diverges / no sign change
            </text>

            <path
                className="xs-fb-line"
                d={`M ${FB_NODE.x + FB_NODE.w} ${FB_CY} H ${FB_RESULT.x - 4}`}
                markerEnd="url(#xs-arrow-amber)"
            />

            {MAIN_NODES.map((n) => (
                <g key={n.title}>
                    <rect
                        className={n.accent ? 'rd-center-rect' : 'rd-node-rect'}
                        x={n.x}
                        y={MAIN_Y}
                        width={n.w}
                        height={MAIN_H}
                        rx={10}
                    />
                    <text className={n.accent ? 'rd-center-label xs-title' : 'rd-label xs-title'} x={n.x + n.w / 2} y={MAIN_Y + 26}>
                        {n.title}
                    </text>
                    <text className="rd-sub" x={n.x + n.w / 2} y={MAIN_Y + 44}>
                        {n.sub}
                    </text>
                </g>
            ))}

            <g>
                <rect className="rd-node-rect" x={FB_NODE.x} y={FB_NODE.y} width={FB_NODE.w} height={FB_NODE.h} rx={10} />
                <text className="rd-label xs-title" x={FB_NODE.x + FB_NODE.w / 2} y={FB_NODE.y + 26}>
                    Bisection / Brent Fallback
                </text>
                <text className="rd-sub" x={FB_NODE.x + FB_NODE.w / 2} y={FB_NODE.y + 44}>
                    bounded interval solver
                </text>
            </g>

            <g>
                <rect className="rd-center-rect" x={FB_RESULT.x} y={FB_RESULT.y} width={FB_RESULT.w} height={FB_RESULT.h} rx={10} />
                <text className="rd-center-label xs-title" x={FB_RESULT.x + FB_RESULT.w / 2} y={FB_RESULT.y + 26}>
                    SolverResult
                </text>
                <text className="rd-sub rd-center-sub" x={FB_RESULT.x + FB_RESULT.w / 2} y={FB_RESULT.y + 44}>
                    never silent NaN
                </text>
            </g>
        </svg>
    );
}
