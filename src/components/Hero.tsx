import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { homePath } from '../routing';
import { HeroVisual } from './HeroVisual';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
};

function RotatingRole({ roles }: { roles: readonly string[] }) {
  return (
    <motion.span
      key={roles[0]}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="hero-role"
    >
      {roles.join('  ·  ')}
    </motion.span>
  );
}

export function Hero() {
  const { t, lang } = useApp();
  const home = homePath(lang);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const visualOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section className="hero" id="top" ref={ref}>
      <motion.div
        className="hero-inner"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div style={{ y: textY }}>
          <motion.div variants={item} className="hero-eyebrow">
            <span className="pulse" />
            {t.hero.eyebrow}
          </motion.div>
          <motion.h1 variants={item} className="hero-name">
            {t.hero.greeting}
            <br />
            {t.hero.nameFirst}{' '}
            <span className="grad">{t.hero.nameLast}</span>
          </motion.h1>
          <motion.div variants={item}>
            <RotatingRole roles={t.hero.roles} />
          </motion.div>
          <motion.p variants={item} className="hero-desc">
            {t.hero.desc}
          </motion.p>
          <motion.div variants={item} className="hero-ctas">
            <a href={`${home}#projects`} className="btn btn-primary">
              {t.hero.ctaProjects}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M12 5v14m0 0 6-6m-6 6-6-6" />
              </svg>
            </a>
            <a href={`${home}#contact`} className="btn btn-ghost">
              {t.hero.ctaContact}
            </a>
          </motion.div>
          <motion.div variants={item} className="hero-meta">
            {t.hero.stats.map((s) => (
              <div className="meta-item" key={s.lbl}>
                <div className="num">{s.num}</div>
                <div className="lbl">{s.lbl}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          style={{ y: visualY, opacity: visualOpacity }}
        >
          <HeroVisual progress={scrollYProgress} />
        </motion.div>
      </motion.div>
    </section>
  );
}
