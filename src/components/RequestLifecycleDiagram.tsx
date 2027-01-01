const NODES = [
    { x: 16, title: 'HTTP Request', sub: 'Bearer JWT · JSON' },
    { x: 194, title: 'Auth + Tenant', sub: 'resolver · org scope' },
    { x: 372, title: 'RBAC Guard', sub: 'permissions · plan' },
    { x: 550, title: 'Use Case', sub: '~170 · pure logic' },
    { x: 728, title: 'Shared DB', sub: '+ tenant isolation' },
];

const NODE_W = 148;
const NODE_H = 56;
const NODE_Y = 44;
const CY = NODE_Y + NODE_H / 2;

export function RequestLifecycleDiagram() {
    return (
        <svg
            className="rl-svg"
            viewBox="0 0 900 220"
            role="img"
            aria-label="Request lifecycle: HTTP request through auth, tenant resolver, RBAC guard, use case and tenant-isolated shared database"
        >
            <title>Request lifecycle: HTTP request through auth, tenant resolver, RBAC guard, use case and tenant-isolated shared database</title>
            <defs>
                <marker
                    id="rl-arrow"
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
                        markerEnd="url(#rl-arrow)"
                    />
                );
            })}

            <path className="rl-deny-link" d="M446 100 V140" />
            <path className="rl-deny-link" d="M802 100 V140" />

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
                    <text className={i === NODES.length - 1 ? 'rd-center-label' : 'rd-label'} x={n.x + NODE_W / 2} y={NODE_Y + 26}>
                        {n.title}
                    </text>
                    <text className="rd-sub" x={n.x + NODE_W / 2} y={NODE_Y + 44}>
                        {n.sub}
                    </text>
                </g>
            ))}

            <g>
                <rect className="rl-badge-rect rl-badge-deny" x={368} y={142} width={156} height={34} rx={8} />
                <text className="rl-badge-label rl-badge-deny-text" x={446} y={157}>403 Forbidden</text>
                <text className="rl-badge-sub" x={446} y={170}>denied before use case</text>
            </g>
            <g>
                <rect className="rl-badge-rect rl-badge-ok" x={726} y={142} width={152} height={34} rx={8} />
                <text className="rl-badge-label rl-badge-ok-text" x={802} y={157}>200 OK</text>
                <text className="rl-badge-sub" x={802} y={170}>tenant-scoped rows</text>
            </g>
        </svg>
    );
}
