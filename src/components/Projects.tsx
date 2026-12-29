import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Section } from './Section';

export function Projects() {
  const { t } = useApp();
  const p = t.projects;

  return (
    <Section id="projects" index={p.index} title={p.title}>
      <div className="projects-grid">
        {p.cards.map((card, i) => (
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
                {String(i + 1).padStart(2, '0')} — {card.title}
              </h3>
              <p>{card.desc}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
