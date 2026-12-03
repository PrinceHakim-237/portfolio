import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { RobotScene } from '../3d/RobotScene';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center pt-28 md:pt-32 overflow-hidden">
      <div className="container-custom relative z-10 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-8 items-center w-full">
        {/* Colonne gauche — Texte */}
        <div className="flex flex-col gap-6 md:gap-8 items-start text-left">
          {/* Badge disponibilité */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="badge self start"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            {t.hero.available}
          </motion.div>

          {/* Salutation */}
          <motion.p
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-sm md:text-base text-secondary"
          >
            {t.hero.greeting}
          </motion.p>

          {/* Nom */}
          <motion.h1
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-[0.95] tracking-tight"
          >
            {t.hero.name}
          </motion.h1>

          {/* Rôle */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex items-center gap-3"
          >
            <span className="h-px w-8 bg-border-hover" />
            <span className="text-xs md:text-sm font-medium uppercase tracking-[0.2em] text-secondary">
              {t.hero.role}
            </span>
          </motion.div>

          {/* Description */}
          <motion.p
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="max-w-md text-sm md:text-base text-secondary leading-relaxed"
          >
            {t.hero.description}
          </motion.p>

          {/* CTA */}
          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a href="#projects" className="btn-primary text-sm">
              {t.hero.viewWork}
              <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn-secondary text-sm">
              <Sparkles size={16} />
              {t.hero.getInTouch}
            </a>
          </motion.div>
        </div>

        {/* Colonne droite — 3D */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[400px] sm:h-[500px] lg:h-[600px] w-full"
        >
          <RobotScene />
        </motion.div>
      </div>

      {/* Indicateur scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-secondary">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-border-hover to-transparent" />
      </motion.div>
    </section>
  );
}