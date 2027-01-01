import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { projectSlug } from '../projectSlug';
import { MermaidDiagram } from './MermaidDiagram';
import {
    B2BConnectionsDiagram,
    DataModelDiagram,
    IdentityTenantsDiagram,
    LayeredArchitectureDiagram,
    RbacAclDiagram,
    WebhooksSequenceDiagram,
} from './DeepDiveDiagrams';
import { XirrSolverDiagram } from './XirrSolverDiagram';
import { RequestLifecycleDiagram } from './RequestLifecycleDiagram';
import { DomainMapDiagram } from './DomainMapDiagram';
import { ApiContractInspector } from './ApiContractInspector';
import { DecimalPipelineDiagram } from './DecimalPipelineDiagram';
import { FinancialPlayground } from './FinancialPlayground';
import { ZoomableDiagram, type ZoomDiagramLabels } from './ZoomableDiagram';
import { ProjectBlocks } from './ProjectBlocks';
import { HighlightText } from './HighlightText';
import type { ProjectBlock, ProjectCard, Translations } from '../i18n';

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}

function ArrowIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function ProjectLinks({ card, p }: { card: ProjectCard; p: Translations['projects'] }) {
  return (
    <div className="project-links">
      {card.url && (
        <a className="project-link" href={card.url} target="_blank" rel="noopener noreferrer">
          {p.links.github}
          <ArrowIcon />
        </a>
      )}
      {card.npmUrl && (
        <a className="project-link" href={card.npmUrl} target="_blank" rel="noopener noreferrer">
          {p.links.npm}
          <ArrowIcon />
        </a>
      )}
      {card.docsUrl && (
        <a className="project-link" href={card.docsUrl} target="_blank" rel="noopener noreferrer">
          {p.links.docs}
          <ArrowIcon />
        </a>
      )}
      {card.frontUrl && (
        <a className="project-link" href={card.frontUrl} target="_blank" rel="noopener noreferrer">
          {p.links.front}
          <ArrowIcon />
        </a>
      )}
    </div>
  );
}

function CodeWindow({ snippet, name }: { snippet: string; name: string }) {
  return (
    <div className="project-code">
      <div className="project-code-bar">
        <span className="project-code-dot" />
        <span className="project-code-dot" />
        <span className="project-code-dot" />
        <span className="project-code-name">{name}</span>
      </div>
      <pre>
        <code>
          {snippet.split('\n').map((line, i) =>
            line.trimStart().startsWith('//') ? (
              <span key={i} className="tok-com">
                {line}
                {'\n'}
              </span>
            ) : (
              <span key={i}>
                {line}
                {'\n'}
              </span>
            ),
          )}
        </code>
      </pre>
    </div>
  );
}

function InstallCmd({ cmd, copyLabel, copiedLabel }: { cmd: string; copyLabel: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div className="pd-install">
      <code className="pd-install-cmd">{cmd}</code>
      <button type="button" className="pd-install-copy" onClick={onCopy}>
        {copied ? copiedLabel : copyLabel}
      </button>
    </div>
  );
}

function renderBlockContent(block: ProjectBlock, zoom: ZoomDiagramLabels) {
  return (
    <>
      {block.body &&
        block.body.split('\n\n').map((para, i) => (
          <p className="pd-desc" key={i}>
            <HighlightText text={para} />
          </p>
        ))}
      {block.diagram?.type === 'mermaid' && (
        <ZoomableDiagram title={block.title} labels={zoom}>
          <MermaidDiagram code={block.diagram.code} />
        </ZoomableDiagram>
      )}
      {block.diagram?.foot && block.diagram.type === 'mermaid' && (
        <p className="pd-mermaid-foot">
          <HighlightText text={block.diagram.foot} />
        </p>
      )}
      {block.diagram?.type === 'xirr-solver' && (
        <div className="pd-diagram pd-mermaid">
          <ZoomableDiagram title={block.title} labels={zoom}>
            <XirrSolverDiagram />
          </ZoomableDiagram>
          {block.diagram.foot && (
            <p className="pd-mermaid-foot">
              <HighlightText text={block.diagram.foot} />
            </p>
          )}
        </div>
      )}
      {block.diagram?.type === 'svg' && (
        <div className="pd-diagram pd-mermaid">
          <ZoomableDiagram title={block.title} labels={zoom}>
            {block.diagram.svg === 'layered-arch' && <LayeredArchitectureDiagram />}
            {block.diagram.svg === 'rbac-acl' && <RbacAclDiagram />}
            {block.diagram.svg === 'identity-tenants' && <IdentityTenantsDiagram />}
            {block.diagram.svg === 'b2b-connections' && <B2BConnectionsDiagram />}
            {block.diagram.svg === 'data-model' && <DataModelDiagram />}
            {block.diagram.svg === 'webhooks-sequence' && <WebhooksSequenceDiagram />}
          </ZoomableDiagram>
          {block.diagram.foot && (
            <p className="pd-mermaid-foot">
              <HighlightText text={block.diagram.foot} />
            </p>
          )}
        </div>
      )}
      {block.items && block.items.length > 0 && (
        <ul className="exp-detail-hits">
          {block.items.map((item) => (
            <li key={item}>
              <HighlightText text={item} />
            </li>
          ))}
        </ul>
      )}
      {block.table && (
        <div className="pd-table pd-block-table">
          <div
            className="pd-table-row"
            style={{ gridTemplateColumns: `minmax(140px, 220px) repeat(${block.table.columns.length - 1}, 1fr)` }}
          >
            {block.table.columns.map((c) => (
              <span className="pd-table-key" key={c}>
                {c}
              </span>
            ))}
          </div>
          {block.table.rows.map((row, i) => (
            <div
              className="pd-table-row"
              style={{ gridTemplateColumns: `minmax(140px, 220px) repeat(${block.table!.columns.length - 1}, 1fr)` }}
              key={i}
            >
              {row.map((cell, j) =>
                j === 0 ? (
                  <span className="pd-table-key" key={j}>
                    {cell}
                  </span>
                ) : (
                  <span className="pd-table-val" key={j}>
                    <HighlightText text={cell} />
                  </span>
                ),
              )}
            </div>
          ))}
        </div>
      )}
      {block.code && block.code.length > 0 && (
        <div className={block.code.length > 1 ? 'pd-examples' : 'pd-code-single'}>
          {block.code.map((c) => (
            <CodeWindow key={c.name} snippet={c.code} name={c.name} />
          ))}
        </div>
      )}
    </>
  );
}

export function ProjectDetail() {
  const { t, lang } = useApp();
  const p = t.projects;
  const hash = useHash();
  const slug = hash.startsWith('#project/') ? hash.slice('#project/'.length) : null;
  const card = slug ? p.cards.find((c) => projectSlug(c.title) === slug) : undefined;
  const cardIndex = card ? p.cards.indexOf(card) : -1;
  const prevCard = cardIndex > 0 ? p.cards[cardIndex - 1] : undefined;
  const nextCard = cardIndex >= 0 ? p.cards[cardIndex + 1] : undefined;
  const jumps = card?.jumps ?? (card?.simulator ? p.caseStudy.jumps : undefined);
  const tabs = card?.tabs ?? p.caseStudy.tabs;

  useEffect(() => {
    if (!card) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') window.location.hash = 'projects';
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [card]);

  return (
    <AnimatePresence>
      {card && slug && (
        <motion.div
          key={slug}
          className="project-overlay"
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="container project-detail-wrap">
            <a className="project-back" href="#projects">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M19 12H5m7-7-7 7 7 7" />
              </svg>
              {p.back}
            </a>

            <header className="pd-head">
              {card.kind && <span className="project-kind">{card.kind}</span>}
              <h1 className="pd-title">{card.title}</h1>
              <ProjectLinks card={card} p={p} />
            </header>

            <div className="pd-main">
              {card.metrics && card.metrics.length > 0 && (
                <section className="pd-block section--project">
                  <div className="pd-metrics">
                    {card.metrics.map((m) => (
                      <div className="pd-metric" key={m.label}>
                        <span className="pd-metric-value">{m.value}</span>
                        <span className="pd-metric-label">{m.label}</span>
                      </div>
                    ))}
                  </div>
                  {jumps && jumps.length > 0 && (
                    <nav className="pd-jumps">
                      {jumps.map((j) => (
                        <a
                          key={j.id}
                          className="pd-jump"
                          href={`#${j.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            document.getElementById(j.id)?.scrollIntoView({ behavior: 'smooth' });
                          }}
                        >
                          {j.label}
                        </a>
                      ))}
                    </nav>
                  )}
                </section>
              )}

              <section className="pd-block section--project">
                <h2 className="pd-label">{p.overview}</h2>
                {(card.longDesc ?? card.desc)
                  .split('\n\n')
                  .map((para, i) => (
                    <p className="pd-desc" key={i}>
                      <HighlightText text={para} />
                    </p>
                  ))}
                {card.tags && card.tags.length > 0 && (
                  <div className="exp-detail-tags pd-overview-tags">
                    {card.tags.map((tag) => (
                      <span className="chip" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </section>

              {card.lifecycleDiagram && (
                <section className="pd-block section--project" id="request-flow">
                  <h2 className="pd-label">{p.caseStudy.requestFlow}</h2>
                  <div className="project-diagram">
                    <div className="project-code-bar">
                      <span className="project-code-dot" />
                      <span className="project-code-dot" />
                      <span className="project-code-dot" />
                      <span className="project-code-name">request-lifecycle.svg</span>
                    </div>
                    <div className="project-diagram-body pd-diagram-body-wide">
                      <ZoomableDiagram
                        title={p.caseStudy.requestFlow}
                        subtitle="request-lifecycle.svg"
                        labels={p.caseStudy}
                      >
                        <RequestLifecycleDiagram />
                      </ZoomableDiagram>
                    </div>
                  </div>
                </section>
              )}

              {card.decimalDiagram && (
                <section className="pd-block section--project" id="decimal-engine">
                  <h2 className="pd-label">{p.caseStudy.decimalEngine}</h2>
                  <div className="project-diagram">
                    <div className="project-code-bar">
                      <span className="project-code-dot" />
                      <span className="project-code-dot" />
                      <span className="project-code-dot" />
                      <span className="project-code-name">decimal-pipeline.svg</span>
                    </div>
                    <div className="project-diagram-body pd-diagram-body-wide">
                      <ZoomableDiagram
                        title={p.caseStudy.decimalEngine}
                        subtitle="decimal-pipeline.svg"
                        labels={p.caseStudy}
                      >
                        <DecimalPipelineDiagram />
                      </ZoomableDiagram>
                    </div>
                  </div>
                </section>
              )}

              {card.adrs && card.adrs.length > 0 && (
                <section className="pd-block section--project" id="adrs">
                  <h2 className="pd-label">{p.caseStudy.adrs}</h2>
                  <div className="pd-adrs">
                    {card.adrs.map((adr) => (
                      <article className="pd-adr" key={adr.title}>
                        <h3 className="pd-adr-title">{adr.title}</h3>
                        <div className="pd-adr-row">
                          <span className="pd-adr-tag pd-adr-tag-problem">{p.caseStudy.problem}</span>
                          <p><HighlightText text={adr.problem} /></p>
                        </div>
                        <div className="pd-adr-row">
                          <span className="pd-adr-tag pd-adr-tag-decision">{p.caseStudy.decision}</span>
                          <p><HighlightText text={adr.decision} /></p>
                        </div>
                        <div className="pd-adr-row">
                          <span className="pd-adr-tag pd-adr-tag-tradeoff">{p.caseStudy.tradeoff}</span>
                          <p><HighlightText text={adr.tradeoff} /></p>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {card.simulator && card.simulator.length > 0 && (
                <section className="pd-block section--project" id="inspector">
                  <h2 className="pd-label">{p.caseStudy.simulator}</h2>
                  <ApiContractInspector scenarios={card.simulator} labels={{ ...p.caseStudy, copied: p.copied }} />
                </section>
              )}

              {card.playground && (
                <section className="pd-block section--project" id="playground">
                  <h2 className="pd-label">{p.caseStudy.liveCalculator}</h2>
                  <FinancialPlayground
                    labels={p.caseStudy.playground}
                    lang={lang}
                    copiedLabel={p.copied}
                  />
                </section>
              )}

              {card.domains && card.domains.length > 0 && (
                <section className="pd-block section--project" id="domains">
                  <h2 className="pd-label">{p.caseStudy.domains}</h2>
                  <div className="project-diagram">
                    <div className="project-code-bar">
                      <span className="project-code-dot" />
                      <span className="project-code-dot" />
                      <span className="project-code-dot" />
                      <span className="project-code-name">domain-map.svg</span>
                    </div>
                    <div className="project-diagram-body pd-diagram-body-wide">
                      <ZoomableDiagram
                        title={p.caseStudy.domains}
                        subtitle="domain-map.svg"
                        labels={p.caseStudy}
                      >
                        <DomainMapDiagram />
                      </ZoomableDiagram>
                    </div>
                  </div>
                  <div className="pd-domains">
                    {card.domains.map((d) => (
                      <a className="pd-domain" href={d.href} target="_blank" rel="noopener noreferrer" key={d.name}>
                        <h3>{d.name}</h3>
                        <p><HighlightText text={d.desc} /></p>
                      </a>
                    ))}
                  </div>
                </section>
              )}

              {card.modules && card.modules.length > 0 && (
                <section className="pd-block section--project" id="modules">
                  <h2 className="pd-label">{p.caseStudy.modules}</h2>
                  <div className="pd-domains">
                    {card.modules.map((d) =>
                      d.href ? (
                        <a className="pd-domain" href={d.href} target="_blank" rel="noopener noreferrer" key={d.name}>
                          <h3>{d.name}</h3>
                          <p><HighlightText text={d.desc} /></p>
                        </a>
                      ) : (
                        <div className="pd-domain" key={d.name}>
                          <h3>{d.name}</h3>
                          <p><HighlightText text={d.desc} /></p>
                        </div>
                      ),
                    )}
                  </div>
                </section>
              )}

              {card.deepLinks && card.deepLinks.length > 0 && (
                <section className="pd-block section--project">
                  <div className="project-links">
                    {card.deepLinks.map((l) => (
                      <a className="project-link" href={l.url} target="_blank" rel="noopener noreferrer" key={l.url}>
                        {l.label}
                        <ArrowIcon />
                      </a>
                    ))}
                  </div>
                </section>
              )}

              {card.installCmd && (
                <section className="pd-block section--project">
                  <InstallCmd cmd={card.installCmd} copyLabel={p.copy} copiedLabel={p.copied} />
                </section>
              )}

              {card.examples && card.examples.length > 0 && (
                <section className="pd-block section--project">
                  <h2 className="pd-label">{p.examples}</h2>
                  <div className="pd-examples">
                    {card.examples.map((ex) => (
                      <CodeWindow key={ex.name} snippet={ex.code} name={ex.name} />
                    ))}
                  </div>
                </section>
              )}

              {card.api && card.api.length > 0 && (
                <section className="pd-block section--project">
                  <h2 className="pd-label">{p.api}</h2>
                  <div className="pd-table">
                    {card.api.map((row) => (
                      <div className="pd-table-row" key={row.area}>
                        <span className="pd-table-key">{row.area}</span>
                        <span className="pd-table-val">{row.exports}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {card.compat && card.compat.length > 0 && (
                <section className="pd-block section--project">
                  <h2 className="pd-label">{p.compat}</h2>
                  <div className="pd-table">
                    {card.compat.map((row) => (
                      <div className="pd-table-row" key={row.family}>
                        <span className="pd-table-key">{row.family}</span>
                        <span className="pd-table-val">{row.behavior}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {card.blocks && card.blocks.length > 0 && (
                card.blocks.every((b) => !!b.tab && b.tab in tabs) ? (
                  <section className="pd-block section--project" id="deep-dive">
                    <h2 className="pd-label">{p.caseStudy.deepDive}</h2>
                    <ProjectBlocks
                      blocks={card.blocks}
                      tabs={tabs}
                      renderBlock={(block) => renderBlockContent(block, p.caseStudy)}
                    />
                  </section>
                ) : (
                  card.blocks.map((block) => (
                    <section className="pd-block section--project" key={block.title}>
                      <h2 className="pd-label">{block.title}</h2>
                      {renderBlockContent(block, p.caseStudy)}
                    </section>
                  ))
                )
              )}

              {card.highlights && card.highlights.length > 0 && (
                <section className="pd-block section--project">
                  <h2 className="pd-label">{p.highlights}</h2>
                  <ul className="exp-detail-hits pd-hits">
                    {card.highlights.map((h) => (
                      <li key={h.lead}>
                        <strong>{h.lead}</strong> <HighlightText text={h.text} />
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {card.facts && card.facts.length > 0 && (
                <section className="pd-block section--project">
                  <h2 className="pd-label">{card.factsTitle ?? p.conventions}</h2>
                  <div className="pd-facts">
                    {card.facts.map((f) => (
                      <div className="fact" key={f.k}>
                        <span>{f.k}</span>
                        <span>{f.v}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {card.roadmap && card.roadmap.length > 0 && (
                <section className="pd-block section--project">
                  <h2 className="pd-label">{p.roadmap}</h2>
                  <div className="exp-detail-tags">
                    {card.roadmap.map((r) => (
                      <span className="chip" key={r}>
                        {r}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {card.docsUrl && (
                <section className="pd-block section--project pd-closing">
                  <div className="project-links">
                    {card.url ? (
                      <a
                        className="project-link"
                        href={card.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {p.githubCta}
                        <ArrowIcon />
                      </a>
                    ) : (
                      card.docsUrl && (
                        <a
                          className="project-link pd-closing-docs"
                          href={card.docsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {p.docsCta}
                          <ArrowIcon />
                        </a>
                      )
                    )}
                    {prevCard?.docsUrl && (
                      <a className="project-link" href={`#project/${projectSlug(prevCard.title)}`}>
                        <ArrowIcon />
                        {p.prevProject} — {prevCard.title}
                      </a>
                    )}
                    {nextCard?.docsUrl && (
                      <a className="project-link" href={`#project/${projectSlug(nextCard.title)}`}>
                        {p.nextProject} — {nextCard.title}
                        <ArrowIcon />
                      </a>
                    )}
                  </div>
                  <p className="pd-closing-note">{card.closingNote ?? p.privateRepoNote}</p>
                </section>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
