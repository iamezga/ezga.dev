import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Section } from './Section';
import { projectSlug } from '../projectSlug';
import { MermaidDiagram } from './MermaidDiagram';
import { RadialDiagram } from './RadialDiagram';
import type { ProjectCard, Translations } from '../i18n';

type ProjectsT = Translations['projects'];

function ArrowIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

function ProjectLinks({ card, p }: { card: ProjectCard; p: ProjectsT }) {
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
    </div>
  );
}

function FeaturedCard({ card, p, index }: { card: ProjectCard; p: ProjectsT; index: number }) {
  const detailHash = `#project/${projectSlug(card.title)}`;

  return (
    <motion.article
      className="project-card project-card-featured"
      data-hover
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      onClick={(e) => {
        if (!(e.target as HTMLElement).closest('a')) {
          window.location.hash = detailHash.slice(1);
        }
      }}
    >
      <div className="project-featured-grid">
        <div className="project-featured-info">
          <span className="project-kind">{card.kind}</span>
          <h3>
            {String(index + 1).padStart(2, '0')} — {card.title}
          </h3>
          <p>{card.desc}</p>

          <ProjectLinks card={card} p={p} />

          <a className="project-cta" href={detailHash}>
            {p.view}
            <ArrowIcon />
          </a>
        </div>

        {card.cardDiagram && typeof card.cardDiagram === 'object' ? (
          <div className="project-diagram">
            <div className="project-code-bar">
              <span className="project-code-dot" />
              <span className="project-code-dot" />
              <span className="project-code-dot" />
              <span className="project-code-name">tenancy.svg</span>
            </div>
            <div className="project-diagram-body">
              <RadialDiagram
                center={card.cardDiagram.center}
                centerSub={card.cardDiagram.centerSub}
                nodes={card.cardDiagram.nodes}
                rotationDeg={card.cardDiagram.rotation ?? 0}
              />
            </div>
          </div>
        ) : card.cardDiagram ? (
          <div className="project-diagram">
            <div className="project-code-bar">
              <span className="project-code-dot" />
              <span className="project-code-dot" />
              <span className="project-code-dot" />
              <span className="project-code-name">data-model.mmd</span>
            </div>
            <MermaidDiagram code={card.cardDiagram} className="project-diagram-body" />
          </div>
        ) : (
          card.snippet && (
          <div className="project-code">
            <div className="project-code-bar">
              <span className="project-code-dot" />
              <span className="project-code-dot" />
              <span className="project-code-dot" />
              <span className="project-code-name">{card.snippetName ?? 'snippet.ts'}</span>
            </div>
            <pre>
              <code>
                {card.snippet.split('\n').map((line, i) =>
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
          )
        )}
      </div>
    </motion.article>
  );
}

export function Projects() {
  const { t } = useApp();
  const p = t.projects;
  const featured = p.cards.filter((c) => c.featured);
  const rest = p.cards.filter((c) => !c.featured);

  return (
    <Section id="projects" index={p.index} title={p.title}>
      <div className="projects-grid">
        {featured.map((card) => (
          <FeaturedCard key={card.title} card={card} p={p} index={p.cards.indexOf(card)} />
        ))}
        {rest.map((card, i) => {
          const realIndex = p.cards.indexOf(card);
          return (
            <motion.article
              key={card.title}
              className="project-card"
              data-hover
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
                delay: i * 0.1,
              }}
            >
              <span className="project-soon">{p.soon}</span>
              <div>
                <h3>
                  {String(realIndex + 1).padStart(2, '0')} — {card.title}
                </h3>
                <p>{card.desc}</p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
