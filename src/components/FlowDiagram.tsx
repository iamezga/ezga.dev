import type { ProjectFlowDiagram } from '../i18n';

export function FlowDiagram({ flow }: { flow: ProjectFlowDiagram }) {
    return (
        <svg
            className="rd-svg rd-flow-svg"
            viewBox="0 0 520 252"
            role="img"
            aria-label={`Request flow diagram: ${flow.request} → ${flow.auth} → ${flow.guard} → ${flow.useCase}`}
        >
            <title>{`Request flow diagram: ${flow.request} → ${flow.auth} → ${flow.guard} → ${flow.useCase}`}</title>
            <defs>
                <marker
                    id="rd-flow-arrow"
                    viewBox="0 0 8 8"
                    refX="7"
                    refY="4"
                    markerWidth="7"
                    markerHeight="7"
                    orient="auto-start-reverse"
                >
                    <path d="M0 0 L8 4 L0 8 z" className="rd-flow-arrowhead" />
                </marker>
            </defs>

            <path className="rd-flow" d="M108 48 H134" markerEnd="url(#rd-flow-arrow)" />
            <path className="rd-flow" d="M326 48 H352" markerEnd="url(#rd-flow-arrow)" />
            <path className="rd-flow" d="M429 72 V138" markerEnd="url(#rd-flow-arrow)" />
            <path className="rd-flow" d="M320 165 H308" markerEnd="url(#rd-flow-arrow)" />

            <path className="rd-iso-link" d="M161 190 V210" />
            <path className="rd-iso-link" d="M420 190 V210" />

            <g>
                <rect className="rd-node-rect" x={16} y={24} width={92} height={48} rx={10} />
                <text className="rd-label rd-label-center" x={62} y={53}>
                    {flow.request}
                </text>
            </g>

            <g>
                <rect className="rd-node-rect" x={136} y={24} width={190} height={48} rx={10} />
                <text className="rd-label" x={231} y={44}>
                    {flow.auth}
                </text>
                {flow.authSub && (
                    <text className="rd-sub" x={231} y={60}>
                        {flow.authSub}
                    </text>
                )}
            </g>

            <g>
                <rect className="rd-node-rect" x={354} y={24} width={150} height={48} rx={10} />
                <text className="rd-label" x={429} y={44}>
                    {flow.guard}
                </text>
                {flow.guardSub && (
                    <text className="rd-sub" x={429} y={60}>
                        {flow.guardSub}
                    </text>
                )}
            </g>

            <g>
                <rect className="rd-node-rect" x={320} y={140} width={200} height={50} rx={10} />
                <text className="rd-label" x={420} y={161}>
                    {flow.useCase}
                </text>
                {flow.useCaseSub && (
                    <text className="rd-sub" x={420} y={177}>
                        {flow.useCaseSub}
                    </text>
                )}
            </g>

            <g>
                <rect className="rd-center-rect" x={16} y={140} width={290} height={50} rx={12} />
                <text className="rd-center-label" x={161} y={161}>
                    {flow.schema}
                </text>
                {flow.schemaSub && (
                    <text className="rd-sub rd-center-sub" x={161} y={177}>
                        {flow.schemaSub}
                    </text>
                )}
            </g>

            <g>
                <rect className="rd-iso" x={16} y={212} width={488} height={38} rx={10} />
                <text className="rd-iso-text" x={260} y={227}>
                    {flow.isolation}
                </text>
                {flow.isolationSub && (
                    <text className="rd-iso-text" x={260} y={241}>
                        {flow.isolationSub}
                    </text>
                )}
            </g>
        </svg>
    );
}
