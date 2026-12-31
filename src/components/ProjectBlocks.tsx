import { useState } from 'react';
import type { ProjectBlock } from '../i18n';

export function ProjectBlocks({
    blocks,
    tabs,
    renderBlock,
}: {
    blocks: ProjectBlock[];
    tabs: Record<string, string>;
    renderBlock: (block: ProjectBlock) => React.ReactNode;
}) {
    const keys: string[] = [];
    const grouped = new Map<string, ProjectBlock[]>();
    for (const block of blocks) {
        const key = block.tab ?? '_';
        if (!grouped.has(key)) {
            grouped.set(key, []);
            keys.push(key);
        }
        grouped.get(key)!.push(block);
    }

    const useTabs = keys.length > 1 && keys.every((k) => tabs[k]);
    const [active, setActive] = useState(keys[0]);

    if (!useTabs) {
        return <>{blocks.map((b) => renderBlock(b))}</>;
    }

    const activeBlocks = grouped.get(active) ?? [];

    return (
        <div className="pd-tabs">
            <div className="aci-tabs pd-tabs-bar" role="tablist">
                {keys.map((k) => (
                    <button
                        key={k}
                        type="button"
                        role="tab"
                        aria-selected={k === active}
                        className={`aci-tab ${k === active ? 'aci-tab-active' : ''}`}
                        onClick={() => setActive(k)}
                    >
                        {tabs[k]}
                    </button>
                ))}
            </div>
            <div className="pd-tabs-panel">
                {activeBlocks.map((block) => (
                    <div className="pd-tab-block" key={block.title}>
                        <h3 className="pd-tab-block-title">{block.title}</h3>
                        {renderBlock(block)}
                    </div>
                ))}
            </div>
        </div>
    );
}
