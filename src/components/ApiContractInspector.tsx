import { useState } from 'react';
import type { ProjectSimScenario } from '../i18n';
import { HighlightText } from './HighlightText';

interface InspectorLabels {
    request: string;
    pipeline: string;
    simulateError: string;
    copyJson: string;
    copied: string;
}

function JsonBlock({ code }: { code: string }) {
    return (
        <pre className="aci-json">
            <code>
                {code.split('\n').map((line, i) => {
                    const keyMatch = line.match(/^(\s*)"([^"]+)"(\s*:)/);
                    if (keyMatch) {
                        return (
                            <span key={i}>
                                {keyMatch[1]}
                                <span className="aci-key">"{keyMatch[2]}"</span>
                                {keyMatch[3]}
                                {line.slice(keyMatch[0].length)}
                                {'\n'}
                            </span>
                        );
                    }
                    return (
                        <span key={i}>
                            {line}
                            {'\n'}
                        </span>
                    );
                })}
            </code>
        </pre>
    );
}

export function ApiContractInspector({
    scenarios,
    labels,
}: {
    scenarios: ProjectSimScenario[];
    labels: InspectorLabels;
}) {
    const [selected, setSelected] = useState(0);
    const [errorMode, setErrorMode] = useState(false);
    const [copied, setCopied] = useState(false);

    const scenario = scenarios[selected];
    const isError = errorMode && scenario.errorBody;
    const responseBody = isError ? scenario.errorBody! : scenario.responseBody;
    const responseStatus = isError ? scenario.errorStatus! : scenario.responseStatus;
    const responseStatusText = isError ? scenario.errorStatusText! : scenario.responseStatusText;

    const onCopy = async () => {
        try {
            await navigator.clipboard.writeText(responseBody);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
        } catch {
            // clipboard unavailable
        }
    };

    const select = (i: number) => {
        setSelected(i);
        setErrorMode(false);
        setCopied(false);
    };

    return (
        <div className="aci">
            <div className="aci-tabs" role="tablist">
                {scenarios.map((s, i) => (
                    <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={i === selected}
                        className={`aci-tab ${i === selected ? 'aci-tab-active' : ''}`}
                        onClick={() => select(i)}
                    >
                        <span className="aci-method">{s.method}</span>
                        <span className="aci-path">{s.path}</span>
                    </button>
                ))}
            </div>

            {scenario.desc && <p className="aci-desc"><HighlightText text={scenario.desc} /></p>}

            <div className="aci-grid">
                <div className="aci-pane">
                    <h4 className="aci-pane-title">{labels.request}</h4>
                    <div className="aci-headers">
                        {scenario.headers.map((h) => (
                            <div className="aci-header" key={h.name}>
                                <span className="aci-header-name">{h.name}:</span>{' '}
                                <span className="aci-header-value">{h.value}</span>
                            </div>
                        ))}
                    </div>
                    <JsonBlock code={scenario.body} />

                    <h4 className="aci-pane-title">{labels.pipeline}</h4>
                    <ul className="aci-steps">
                        {scenario.steps.map((step) => (
                            <li key={step}>
                                <span className="aci-check">✓</span> <HighlightText text={step} />
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="aci-pane">
                    <div className="aci-resp-head">
                        <span className={`aci-status ${isError ? 'aci-status-error' : 'aci-status-ok'}`}>
                            {responseStatus} {responseStatusText}
                        </span>
                        <div className="aci-resp-actions">
                            {scenario.errorBody && (
                                <button
                                    type="button"
                                    className={`aci-toggle ${isError ? 'aci-toggle-active' : ''}`}
                                    onClick={() => {
                                        setErrorMode(!errorMode);
                                        setCopied(false);
                                    }}
                                >
                                    {labels.simulateError}
                                </button>
                            )}
                            <button type="button" className="aci-copy" onClick={onCopy}>
                                {copied ? labels.copied : labels.copyJson}
                            </button>
                        </div>
                    </div>
                    <JsonBlock code={responseBody} />
                </div>
            </div>
        </div>
    );
}
