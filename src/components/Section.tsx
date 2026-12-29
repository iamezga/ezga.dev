import { motion } from 'motion/react';
import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  index?: string;
  title?: string;
  children: ReactNode;
}

export function Section({ id, index, title, children }: SectionProps) {
  return (
    <section id={id}>
      <div className="container">
        {title && (
          <motion.div
            className="section-head"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {index && <span className="section-index">({index})</span>}
            <h2 className="section-title">{title}</h2>
            <span className="section-line" />
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
