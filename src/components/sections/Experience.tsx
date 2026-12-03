import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { SectionTitle } from '../ui/SectionTitle';
import { experiences } from '../../data/experience';
import { cn } from '../../lib/utils';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="section-padding relative">
      <div className="container-custom">
        {/* Titre */}
        <SectionTitle
          label={t.experience.label}
          title={t.experience.title}
          highlight={t.experience.titleHighlight}
          subtitle={t.experience.subtitle}
        />

        {/* Liste des expériences */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative max-w-4xl mx-auto"
        >
          {/* Ligne verticale (timeline) */}
          <div
            aria-hidden
            className="absolute top-0 bottom-0 left-[19px] md:left-[23px] w-px bg-border"
          />

          <ul className="flex flex-col gap-8 md:gap-10">
            {experiences.map((item) => {
              const isWork = item.type === 'work';
              const Icon = isWork ? Briefcase : GraduationCap;

              return (
                <motion.li
                  key={item.id}
                  variants={itemVariants}
                  className="relative pl-14 md:pl-20"
                >
                  {/* Icône de la timeline */}
                  <div
                    className={cn(
                      'absolute left-0 top-0 w-10 h-10 md:w-12 md:h-12 rounded-full',
                      'bg-surface border border-border flex items-center justify-center',
                      'transition-colors duration-300'
                    )}
                  >
                    <Icon
                      size={16}
                      className={cn(
                        'transition-colors duration-300',
                        isWork ? 'text-primary' : 'text-secondary'
                      )}
                    />
                  </div>

                  {/* Carte contenu */}
                  <div className="card-surface flex flex-col gap-4 group">
                    {/* Header : rôle + période */}
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 md:gap-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] uppercase tracking-widest text-secondary/70 font-mono">
                          {isWork
                            ? t.experience.workLabel
                            : t.experience.educationLabel}
                        </span>
                        <h3 className="text-lg md:text-xl font-semibold text-primary leading-tight">
                          {item.role}
                        </h3>
                        <span className="text-sm text-secondary">
                          {item.organization}
                        </span>
                      </div>

                      <div className="flex flex-col md:items-end gap-1 shrink-0">
                        <span className="text-xs font-medium text-primary">
                          {item.period}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-secondary">
                          <MapPin size={12} />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-secondary leading-relaxed">
                      {item.description}
                    </p>

                    {/* Tags */}
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider rounded-full bg-background border border-border text-secondary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* CTA discret */}
                    <a
                      href="#contact"
                      className="mt-2 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-secondary hover:text-primary transition-colors self-start"
                    >
                      {t.experience.viewMore}
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}