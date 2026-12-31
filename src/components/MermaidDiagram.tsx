import { useEffect, useRef, useState } from 'react';
import { HighlightText } from './HighlightText';

let mermaidInit: Promise<typeof import('mermaid').default> | null = null;

function getMermaid() {
  mermaidInit ??= import('mermaid').then((m) => {
    m.default.initialize({
      startOnLoad: false,
      theme: 'base',
      securityLevel: 'strict',
      flowchart: { useMaxWidth: false },
      er: { useMaxWidth: false },
      sequence: { useMaxWidth: false },
      fontFamily: 'JetBrains Mono, monospace',
      themeVariables: {
        background: 'transparent',
        primaryColor: '#141417',
        primaryTextColor: '#f2f2f4',
        primaryBorderColor: '#3a3a44',
        lineColor: '#8a8a99',
        secondaryColor: '#101013',
        tertiaryColor: '#0a0a0c',
        fontSize: '13px',
      },
    });
    return m.default;
  });
  return mermaidInit;
}

export function MermaidDiagram({ code, foot, className }: { code: string; foot?: string; className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [failedCode, setFailedCode] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getMermaid()
      .then(async (mermaid) => {
        const id = `pd-mmd-${Math.random().toString(36).slice(2, 10)}`;
        const { svg } = await mermaid.render(id, code);
        if (!cancelled && hostRef.current) hostRef.current.innerHTML = svg;
      })
      .catch(() => {
        if (!cancelled) setFailedCode(code);
      });
    return () => {
      cancelled = true;
    };
  }, [code]);

  return (
    <div className={className ? `pd-diagram pd-mermaid ${className}` : 'pd-diagram pd-mermaid'}>
      {failedCode === code ? (
        <pre className="pd-mermaid-fallback">
          <code>{code}</code>
        </pre>
      ) : (
        <div ref={hostRef} className="pd-mermaid-svg" />
      )}
      {foot && <p className="pd-mermaid-foot"><HighlightText text={foot} /></p>}
    </div>
  );
}
