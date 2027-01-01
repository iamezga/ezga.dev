const CX = 480;
const CY = 220;

const CENTER = { x: 380, y: 190, w: 200, h: 60 };
const NODE_W = 160;
const NODE_H = 48;

const SATELLITES: { name: string; cx: number; cy: number; label: string; pillDx?: number }[] = [
    { name: 'Auth', cx: 140, cy: 80, label: 'session ctx' },
    { name: 'Memberships', cx: 140, cy: 220, label: 'MemberAdded' },
    { name: 'Teams', cx: 140, cy: 360, label: 'team grants' },
    { name: 'Connections', cx: 820, cy: 80, label: 'SharedContainer', pillDx: 30 },
    { name: 'Billing', cx: 820, cy: 220, label: 'SubscriptionUpdated', pillDx: 30 },
    { name: 'Webhooks', cx: 820, cy: 360, label: 'OutboxEvent · HMAC', pillDx: 30 },
];

function rectEdge(rx: number, ry: number, rw: number, rh: number, tx: number, ty: number) {
    const cx = rx + rw / 2;
    const cy = ry + rh / 2;
    const dx = tx - cx;
    const dy = ty - cy;
    const sx = dx !== 0 ? rw / 2 / Math.abs(dx) : Infinity;
    const sy = dy !== 0 ? rh / 2 / Math.abs(dy) : Infinity;
    const t = Math.min(sx, sy);
    return { x: cx + dx * t, y: cy + dy * t };
}

function pillWidth(label: string) {
    return Math.round(label.length * 6.4 + 18);
}

export function DomainMapDiagram() {
    const links = SATELLITES.map((s) => {
        const from = rectEdge(CENTER.x, CENTER.y, CENTER.w, CENTER.h, s.cx, s.cy);
        const to = rectEdge(s.cx - NODE_W / 2, s.cy - NODE_H / 2, NODE_W, NODE_H, CX, CY);
        return {
            name: s.name,
            label: s.label,
            d: `M ${from.x} ${from.y} L ${to.x} ${to.y}`,
            mx: (from.x + to.x) / 2 + (s.pillDx ?? 0),
            my: (from.y + to.y) / 2,
        };
    });

    return (
        <svg
            className="rl-svg"
            viewBox="0 0 960 440"
            role="img"
            aria-label="Domain map: workspace tenant core connected to auth, memberships, teams, connections, billing and webhooks"
        >
            <title>Domain map: workspace tenant core connected to auth, memberships, teams, connections, billing and webhooks</title>
            {links.map((l) => (
                <path key={`edge-${l.name}`} className="dm-edge" d={l.d} />
            ))}
            {links.map((l) => {
                const w = pillWidth(l.label);
                return (
                    <g key={`pill-${l.name}`}>
                        <rect
                            className="dm-pill-rect"
                            x={l.mx - w / 2}
                            y={l.my - 11}
                            width={w}
                            height={22}
                            rx={11}
                        />
                        <text className="dm-pill-text" x={l.mx} y={l.my + 3.5}>
                            {l.label}
                        </text>
                    </g>
                );
            })}
            {SATELLITES.map((s) => (
                <g key={s.name}>
                    <rect
                        className="rd-node-rect"
                        x={s.cx - NODE_W / 2}
                        y={s.cy - NODE_H / 2}
                        width={NODE_W}
                        height={NODE_H}
                        rx={10}
                    />
                    <text className="rd-label rd-label-center" x={s.cx} y={s.cy + 4}>
                        {s.name}
                    </text>
                </g>
            ))}
            <rect className="rd-center-rect" x={CENTER.x} y={CENTER.y} width={CENTER.w} height={CENTER.h} rx={12} />
            <text className="rd-center-label" x={CX} y={CY - 4}>
                Workspace / Tenant Core
            </text>
            <text className="rd-sub rd-center-sub" x={CX} y={CY + 16}>
                organizationId boundary
            </text>
        </svg>
    );
}
