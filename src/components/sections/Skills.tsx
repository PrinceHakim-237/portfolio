import { motion } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';
import { SectionTitle } from '../ui/SectionTitle';
import { skillCategories } from '../../data/skills';
import { cn } from '../../lib/utils';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="section-padding relative">
      <div className="container-custom">
        {/* Titre */}
        <SectionTitle
          label={t.skills.label}
          title={t.skills.title}
          highlight={t.skills.titleHighlight}
          subtitle={t.skills.subtitle}
        />

        {/* Grille 2x2 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
        >
          {skillCategories.map((category) => {
            const content = t.skills.categories[category.key];

            return (
              <motion.div
                key={category.key}
                variants={cardVariants}
                className="card-surface flex flex-col gap-5 group"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-base font-semibold text-primary">
                      {content.title}
                    </h3>
                    <p className="text-xs text-secondary leading-relaxed">
                      {content.description}
                    </p>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-secondary/60 font-mono">
                    {String(category.skills.length).padStart(2, '0')}
                  </span>
                </div>

                {/* Skills badges */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={cn(
                        'px-3 py-1.5 text-xs font-medium rounded-full',
                        'bg-surface-light border border-border text-secondary',
                        'hover:border-border-hover hover:text-primary hover:bg-background',
                        'transition-all duration-300 cursor-default'
                      )}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}