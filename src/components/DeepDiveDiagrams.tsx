import type { ReactNode } from 'react';

/* Shared building blocks for the case-study deep-dive diagrams.
   All text stays in technical English, matching the rest of the SVGs. */

function Node({
    x,
    y,
    w,
    h,
    title,
    sub,
    accent,
}: {
    x: number;
    y: number;
    w: number;
    h: number;
    title: string;
    sub?: string;
    accent?: boolean;
}) {
    const cy = y + h / 2;
    return (
        <g>
            <rect
                className={accent ? 'rd-center-rect' : 'rd-node-rect'}
                x={x}
                y={y}
                width={w}
                height={h}
                rx={10}
            />
            <text
                className={accent ? 'rd-center-label' : 'rd-label'}
                x={x + w / 2}
                y={sub ? cy - 4 : cy + 4}
            >
                {title}
            </text>
            {sub && (
                <text className="rd-sub" x={x + w / 2} y={cy + 14}>
                    {sub}
                </text>
            )}
        </g>
    );
}

function Arrow({ d, id, dashed, amber }: { d: string; id: string; dashed?: boolean; amber?: boolean }) {
    return (
        <path
            className={amber ? 'xs-fb-line' : dashed ? 'dd-dash' : 'rl-arrow-line'}
            d={d}
            markerEnd={`url(#${id})`}
        />
    );
}

function Marker({ id, amber, muted }: { id: string; amber?: boolean; muted?: boolean }) {
    return (
        <marker
            id={id}
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
        >
            <path
                d="M0 0 L8 4 L0 8 z"
                className={amber ? 'xs-arrowhead-amber' : muted ? 'dd-arrowhead-muted' : 'rl-arrowhead'}
            />
        </marker>
    );
}

function EdgeLabel({
    x,
    y,
    anchor,
    children,
}: {
    x: number;
    y: number;
    anchor?: 'start' | 'middle' | 'end';
    children: ReactNode;
}) {
    return (
        <text className="dd-edge-label" x={x} y={y} style={{ textAnchor: anchor ?? 'middle' }}>
            {children}
        </text>
    );
}

function SvgShell({
    id,
    title,
    w = 860,
    h,
    children,
}: {
    id: string;
    title: string;
    w?: number;
    h: number;
    children: ReactNode;
}) {
    return (
        <svg className="rl-svg dd-svg" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title}>
            <title>{title}</title>
            <defs>
                <Marker id={`${id}-arrow`} />
                <Marker id={`${id}-arrow-amber`} amber />
                <Marker id={`${id}-arrow-muted`} muted />
            </defs>
            {children}
        </svg>
    );
}

/* ------------------------------------------------------------------ */
/* 1 · Layered architecture — three horizontal bands, top to bottom   */
/* ------------------------------------------------------------------ */

const BAND1 = [
    { x: 30, title: 'HTTP / Express 5' },
    { x: 235, title: 'OpenAPI Validator' },
    { x: 440, title: 'Background Workers' },
    { x: 645, title: 'Frontend Client' },
];

export function LayeredArchitectureDiagram() {
    const busY = 130;
    const block = { x: 170, y: 190, w: 520, h: 78 };
    const bus2Y = 312;
    const groups = [
        { x: 24, w: 400, label: 'Platform · system.*' },
        { x: 456, w: 400, label: 'Tenant domains · organizationId scoped' },
    ];

    return (
        <SvgShell id="dd-arch" w={880} h={480} title="Layered architecture: delivery entrypoints feed the application manifest and shared contracts, which resolve into isolated tenant and platform domain modules">
            <EdgeLabel x={32} y={28} anchor="start">
                Delivery &amp; Entrypoints
            </EdgeLabel>
            <EdgeLabel x={32} y={178} anchor="start">
                Application &amp; Shared Contracts
            </EdgeLabel>
            <EdgeLabel x={32} y={328} anchor="start">
                Isolated Domain Modules
            </EdgeLabel>

            {BAND1.map((n) => (
                <Node key={n.title} x={n.x} y={44} w={185} h={58} title={n.title} />
            ))}

            {BAND1.map((n) => (
                <path key={`stub-${n.x}`} className="dd-bus-stub" d={`M ${n.x + 92} 102 V ${busY}`} />
            ))}
            <path className="dd-bus" d={`M ${BAND1[0].x + 92} ${busY} H ${BAND1[3].x + 92}`} />
            <Arrow id="dd-arch-arrow" d={`M 430 ${busY} V ${block.y - 4}`} />
            <EdgeLabel x={446} y={160}>
                strict rule — never imports http
            </EdgeLabel>

            <g>
                <rect className="rd-center-rect" x={block.x} y={block.y} width={block.w} height={block.h} rx={10} />
                <text className="rd-center-label" x={block.x + block.w / 2} y={block.y + 30}>
                    applicationManifest — ~170 Use Cases
                </text>
                <text className="rd-sub rd-center-sub" x={block.x + block.w / 2} y={block.y + 54}>
                    assertTenantScope · RBAC Policy Guard · Zod Schemas
                </text>
            </g>

            <path className="dd-bus" d={`M 280 ${block.y + block.h} V ${bus2Y} H 620`} />
            <Arrow id="dd-arch-arrow" d={`M 280 ${bus2Y} V 334`} />
            <Arrow id="dd-arch-arrow" d={`M 620 ${bus2Y} V 334`} />
            <EdgeLabel x={450} y={bus2Y - 8}>
                domain modules · declared consumes
            </EdgeLabel>

            {groups.map((g) => (
                <g key={g.label}>
                    <rect className="dd-group-rect" x={g.x} y={338} width={g.w} height={96} rx={10} />
                    <text className="dd-group-label" x={g.x + 14} y={360}>
                        {g.label}
                    </text>
                </g>
            ))}

            {['audit', 'tenants', 'access', 'billing'].map((name, i) => (
                <g key={name}>
                    <rect className="rd-node-rect" x={44 + (i % 2) * 180} y={370 + Math.floor(i / 2) * 34} width={170} height={28} rx={8} />
                    <text className="dd-chip-label" x={44 + (i % 2) * 180 + 85} y={370 + Math.floor(i / 2) * 34 + 18}>
                        {name}
                    </text>
                </g>
            ))}

            {['organization', 'membership', 'team', 'roles', 'permission', 'connections'].map((name, i) => (
                <g key={name}>
                    <rect className="rd-node-rect" x={474 + (i % 3) * 126} y={370 + Math.floor(i / 3) * 34} width={116} height={28} rx={8} />
                    <text className="dd-chip-label" x={474 + (i % 3) * 126 + 58} y={370 + Math.floor(i / 3) * 34 + 18}>
                        {name}
                    </text>
                </g>
            ))}
        </SvgShell>
    );
}

/* ------------------------------------------------------------------ */
/* 2 · RBAC + ACL — permission resolution model                        */
/* ------------------------------------------------------------------ */

export function RbacAclDiagram() {
    return (
        <SvgShell id="dd-rbac" w={880} h={440} title="RBAC permission resolution: permissions carry scopes, role baselines and membership overrides resolve into the effective permission set, with implicit global permissions and owner derivation">
            <Node x={270} y={24} w={340} h={68} title="Permission" sub="GLOBAL · OWNER · TENANT · SYSTEM · USER" accent />
            <Node x={75} y={148} w={320} h={68} title="RolePermission" sub="role baseline" />
            <Node x={485} y={148} w={320} h={68} title="MembershipPermission" sub="per-membership override" />
            <Node x={75} y={266} w={320} h={62} title="Role" sub="custom · template · system" />
            <Node x={485} y={266} w={320} h={62} title="Membership" />
            <Node x={240} y={365} w={400} h={58} title="Resolved permission set" sub="session cache · module snapshot" accent />

            <Arrow id="dd-rbac-arrow" d="M 380 92 L 235 145" />
            <Arrow id="dd-rbac-arrow" d="M 500 92 L 645 145" />

            <Arrow id="dd-rbac-arrow" d="M 235 216 V 262" />
            <Arrow id="dd-rbac-arrow" d="M 645 216 V 262" />

            <path
                className="rl-arrow-line"
                d="M 395 297 H 481"
                markerEnd="url(#dd-rbac-arrow)"
            />
            <EdgeLabel x={440} y={288}>
                grants
            </EdgeLabel>

            <Arrow id="dd-rbac-arrow" d="M 235 328 L 358 362" />
            <Arrow id="dd-rbac-arrow" d="M 645 328 L 522 362" />

            <path
                className="dd-dash"
                d="M 805 297 H 846 V 58 H 614"
                markerEnd="url(#dd-rbac-arrow-muted)"
            />
            <EdgeLabel x={730} y={52}>
                + all GLOBAL perms — implicit, never stored
            </EdgeLabel>
        </SvgShell>
    );
}

/* ------------------------------------------------------------------ */
/* 3 · Identity & tenants — aggregate model                            */
/* ------------------------------------------------------------------ */

export function IdentityTenantsDiagram() {
    return (
        <SvgShell id="dd-id" h={400} title="Identity and tenancy aggregates: users hold memberships inside organizations, memberships carry roles and types, and authenticate through sessions">
            <Node x={60} y={50} w={170} h={58} title="User" sub="credentials · profile" />
            <Node x={630} y={50} w={170} h={58} title="Organization" sub="tenant boundary" accent />
            <Node x={60} y={180} w={170} h={58} title="MembershipType" sub="owner · admin · member…" />
            <Node x={345} y={160} w={170} h={80} title="Membership" sub="orgId · role · type" accent />
            <Node x={630} y={180} w={170} h={58} title="Role" sub="catalog · custom" />
            <Node x={345} y={310} w={170} h={58} title="Session" sub="Redis · resolved perms" />
            <Node x={630} y={310} w={170} h={58} title="Invitation" sub="email · pending" />

            <path
                className="dd-dash"
                d="M 230 90 H 290 V 185 H 343"
                markerEnd="url(#dd-id-arrow-muted)"
            />
            <path
                className="dd-dash"
                d="M 630 90 H 580 V 185 H 517"
                markerEnd="url(#dd-id-arrow-muted)"
            />
            <Arrow id="dd-id-arrow" d="M 230 209 H 343" />
            <Arrow id="dd-id-arrow" d="M 515 205 H 628" />
            <Arrow id="dd-id-arrow" d="M 430 240 V 308" />
            <path
                className="dd-dash"
                d="M 800 80 H 836 V 335 H 800"
                markerEnd="url(#dd-id-arrow-muted)"
            />

            <EdgeLabel x={260} y={140} anchor="start">has</EdgeLabel>
            <EdgeLabel x={605} y={140} anchor="start">employs</EdgeLabel>
            <EdgeLabel x={286} y={200}>classifies</EdgeLabel>
            <EdgeLabel x={572} y={200}>assigned</EdgeLabel>
            <EdgeLabel x={446} y={278}>authenticates</EdgeLabel>
            <EdgeLabel x={852} y={200} anchor="end">receives</EdgeLabel>
        </SvgShell>
    );
}

/* ------------------------------------------------------------------ */
/* 4 · B2B connections — cross-tenant read-only grants                 */
/* ------------------------------------------------------------------ */

function LineBadge({ cx, cy, text }: { cx: number; cy: number; text: string }) {
    const w = text.length * 5 + 18;
    return (
        <g>
            <rect className="dd-label-bg" x={cx - w / 2} y={cy - 9} width={w} height={18} rx={3} />
            <text className="dd-edge-label" x={cx} y={cy + 4}>
                {text}
            </text>
        </g>
    );
}

export function B2BConnectionsDiagram() {
    return (
        <SvgShell id="dd-b2b" w={880} h={390} title="B2B connections: a directional organization connection links a requester org to a provider org; members consume a shared container grant while the provider grants read-only access to a container subtree">
            <Node x={270} y={20} w={340} h={66} title="OrganizationConnection" sub="PENDING → ACTIVE · direction" accent />

            <Arrow id="dd-b2b-arrow" d="M 360 86 L 200 145" />
            <LineBadge cx={230} cy={114} text="request by org slug" />
            <Arrow id="dd-b2b-arrow" d="M 520 86 L 680 145" />
            <LineBadge cx={650} cy={114} text="accept / decline" />

            <text className="dd-group-label" x={200} y={136} style={{ textAnchor: 'middle' }}>
                Requester org · consumer
            </text>
            <Node x={50} y={148} w={300} h={68} title="Member" sub="connections · permission" />
            <text className="dd-group-label" x={680} y={136} style={{ textAnchor: 'middle' }}>
                Provider org · owner
            </text>
            <Node x={530} y={148} w={300} h={68} title="Member" sub="connections · permission" />

            <Arrow id="dd-b2b-arrow" d="M 200 216 V 282" />
            <LineBadge cx={200} cy={251} text="consumes (read-only)" />
            <Arrow id="dd-b2b-arrow" d="M 680 216 V 282" />
            <LineBadge cx={680} cy={251} text="grants subtree" />

            <Node x={50} y={286} w={300} h={66} title="SharedContainer" sub="the grant · read-only" accent />
            <Node x={530} y={286} w={300} h={66} title="Container + subtree" sub="source resource" />

            <path className="dd-dash" d="M 530 319 H 354" markerEnd="url(#dd-b2b-arrow-muted)" />
            <LineBadge cx={440} cy={319} text="references" />

            <text className="dd-edge-label" x={440} y={378}>
                PER-REQUEST AUTHORIZATION · NO CACHE · REVOKE CUTS ACCESS ON THE NEXT CALL
            </text>
        </SvgShell>
    );
}

/* ------------------------------------------------------------------ */
/* 5 · Data model — workspace engine (ItemType → Container → Item)     */
/* ------------------------------------------------------------------ */

export function DataModelDiagram() {
    return (
        <SvgShell id="dd-data" w={880} h={340} title="Data model: organizations own item types and containers, containers nest and hold items, items are typed and receive interactions from users">
            <Node x={40} y={45} w={220} h={74} title="Organization" sub="tenant root" accent />
            <Node x={330} y={45} w={220} h={74} title="ItemType" sub="fieldSchema · JSON Schema" />
            <Node x={620} y={45} w={220} h={74} title="Container" sub="visibility · parentId" />
            <Node x={40} y={205} w={220} h={74} title="User" sub="credentials · profile" />
            <Node x={330} y={205} w={220} h={74} title="ItemInteraction" sub="notes · activity" />
            <Node x={620} y={205} w={220} h={74} title="Item" sub="customFields validated" accent />

            <Arrow id="dd-data-arrow" d="M 260 82 H 326" />
            <Arrow id="dd-data-arrow" d="M 550 82 H 616" />
            <Arrow id="dd-data-arrow" d="M 260 242 H 326" />
            <Arrow id="dd-data-arrow" d="M 550 242 H 616" />

            <Arrow id="dd-data-arrow" d="M 150 119 V 201" />
            <Arrow id="dd-data-arrow" d="M 440 119 V 201" />
            <Arrow id="dd-data-arrow" d="M 730 119 V 201" />

            <EdgeLabel x={295} y={74}>1:N</EdgeLabel>
            <EdgeLabel x={585} y={74}>1:N</EdgeLabel>
            <EdgeLabel x={295} y={234}>1:N</EdgeLabel>
            <EdgeLabel x={585} y={234}>N:1</EdgeLabel>

            <EdgeLabel x={162} y={168} anchor="start">1:N membership</EdgeLabel>
            <EdgeLabel x={452} y={168} anchor="start">1:N schema</EdgeLabel>
            <EdgeLabel x={742} y={168} anchor="start">1:N items</EdgeLabel>
        </SvgShell>
    );
}

/* ------------------------------------------------------------------ */
/* 6 · Webhooks — outbound event pipeline (vertical steps)             */
/* ------------------------------------------------------------------ */

const WEBHOOK_STEPS = [
    { tag: 'Use Case', title: 'emit(domainEvent, payload)', sub: 'in-process bus' },
    { tag: 'DomainEvent', title: 'outboxService.enqueue()', sub: 'subscribeAll dual-write' },
    { tag: 'Filter', title: 'WebhookEventCatalog.isExportable()', sub: 'opt-in event catalog' },
    { tag: 'Postgres', title: 'Insert OutboxEvent (TX)', sub: 'durable · org scoped' },
    { tag: 'Worker Queue', title: 'BullMQ WebhookDrainJob', sub: 'at-least-once · backoff' },
    { tag: 'Endpoint', title: 'POST Signed Payload (HMAC-SHA256)', sub: 'org webhook endpoint', accent: true },
];

export function WebhooksSequenceDiagram() {
    return (
        <SvgShell id="dd-wh" w={880} h={540} title="Outbound webhooks pipeline: domain events flow through the outbox service into a durable outbox, then a drain job delivers signed payloads to organization endpoints">
            {WEBHOOK_STEPS.map((s, i) => {
                const y = 20 + i * 82;
                const cy = y + 27;
                return (
                    <g key={s.title}>
                        {i > 0 && <Arrow id="dd-wh-arrow" d={`M 440 ${y - 28} V ${y - 2}`} />}
                        <Node x={220} y={y} w={440} h={54} title={s.title} sub={s.sub} accent={s.accent} />
                        <EdgeLabel x={680} y={cy + 4} anchor="start">
                            {s.tag}
                        </EdgeLabel>
                    </g>
                );
            })}
        </SvgShell>
    );
}
