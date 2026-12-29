import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Section } from './Section';
import type { Translations } from '../i18n';

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
};

type ExpItem = Translations['about']['exp'][number];

function DetailBody({
  item,
  visitSite,
  showHeader,
}: {
  item: ExpItem;
  visitSite: string;
  showHeader: boolean;
}) {
  return (
    <>
      {showHeader && (
        <div className="exp-detail-head">
          <span className="exp-detail-period">{item.dateRange}</span>
          <h4 className="exp-detail-role">
            {item.role} <span className="exp-detail-org">@ {item.org}</span>
          </h4>
          {item.url && (
            <a
              className="exp-detail-site"
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {visitSite}
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </a>
          )}
        </div>
      )}
      {item.desc && <p className="exp-detail-desc">{item.desc}</p>}
      {item.hits.length > 0 && (
        <ul className="exp-detail-hits">
          {item.hits.map((h) => (
            <li key={h.lead}>
              <strong>{h.lead}</strong>{' '}
              {h.text.split(/(\*\*[^*]+\*\*)/g).map((seg, idx) =>
                seg.startsWith('**') ? (
                  <strong key={idx}>{seg.slice(2, -2)}</strong>
                ) : (
                  seg
                ),
              )}
            </li>
          ))}
        </ul>
      )}
      {item.tags.length > 0 && (
        <div className="exp-detail-tags">
          {item.tags.map((tag) => (
            <span className="chip" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      )}
    </>
  );
}

export function About() {
  const { t } = useApp();
  const a = t.about;
  const [active, setActive] = useState(0);
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const interactive = a.exp.map((item, i) => ({ item, i })).filter(({ item }) => !item.milestone);

  return (
    <Section id="about" index={a.index} title={a.title}>
      <div className="about-grid">
        <motion.div {...fadeUp} className="about-card">
          <div className="about-mono">eg</div>
          <div className="about-role">{a.cardRole}</div>
          <div className="about-facts">
            {a.facts.map((f) => (
              <div className="fact" key={f.k}>
                <span>{f.k}</span>
                <span>{f.v}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div {...fadeUp} className="about-text">
          <p>{a.p1}</p>
          <p>{a.p2}</p>
          <p>
            <strong>{a.p3.split('—')[0]}—</strong>
            {a.p3.split('—')[1]}
          </p>
          <p className="highlight">{a.p4}</p>
        </motion.div>
      </div>

      <div className="exp-block">
        <motion.h3
          className="exp-title"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {a.expTitle}
        </motion.h3>

        <div className="exp-layout">
          <div className="timeline">
            {a.exp.map((item, i) => {
              if (item.milestone) {
                return (
                  <motion.div
                    key={item.period + item.role}
                    className="timeline-item is-milestone"
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                      delay: i * 0.08,
                    }}
                  >
                    <div className="timeline-btn timeline-btn-static">
                      <span className="timeline-dot" />
                      <span className="timeline-content">
                        <span className="timeline-period">{item.period}</span>
                        <span className="timeline-role">{item.role}</span>
                        <span className="timeline-org">{item.org}</span>
                      </span>
                    </div>
                  </motion.div>
                );
              }

              const activePos = interactive.findIndex((e) => e.i === i);
              return (
                <motion.div
                  key={item.period + item.role}
                  className={`timeline-item${activePos === active ? ' is-active' : ''}${openIdx === i ? ' is-open' : ''}`}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                    delay: i * 0.08,
                  }}
                  onMouseEnter={() => setActive(activePos)}
                >
                  <button
                    type="button"
                    className="timeline-btn"
                    onClick={() => {
                      setActive(activePos);
                      setOpenIdx((o) => (o === i ? null : i));
                    }}
                    aria-expanded={openIdx === i}
                  >
                    <span className="timeline-dot" />
                    <span className="timeline-content">
                      <span className="timeline-period">{item.period}</span>
                      <span className="timeline-role">{item.role}</span>
                      <span className="timeline-org">{item.org}</span>
                    </span>
                    <span className="timeline-chevron" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {openIdx === i && (
                      <motion.div
                        className="timeline-detail-mobile"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <DetailBody item={item} visitSite={a.visitSite} showHeader={false} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          <div className="exp-detail">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="exp-detail-card"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <DetailBody
                  item={interactive[active].item}
                  visitSite={a.visitSite}
                  showHeader
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  );
}
