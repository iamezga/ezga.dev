import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Section } from './Section';

export function Stack() {
  const { t } = useApp();
  const s = t.stack;

  return (
    <Section id="stack" index={s.index} title={s.title}>
      <div className="stack-groups">
        {s.groups.map((group, gi) => (
          <motion.div
            key={group.name}
            className="stack-group"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1],
              delay: gi * 0.08,
            }}
          >
            <h3>{group.name}</h3>
            <div className="chips">
              {group.items.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
