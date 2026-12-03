import { motion } from 'framer-motion';
import { Download, Briefcase, GraduationCap, MapPin, Circle } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { SectionTitle } from '../ui/SectionTitle';
import { features } from '../../data/features';
import { cn } from '../../lib/utils';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function About() {
  const { t, isRTL } = useLanguage();

  const infoItems = [
    { icon: Briefcase, label: t.about.role, value: t.about.roleValue },
    { icon: GraduationCap, label: t.about.education, value: t.about.educationValue },
    { icon: MapPin, label: t.about.location, value: t.about.locationValue },
    { icon: Circle, label: t.about.status, value: t.about.statusValue, accent: true },
  ];

  const featureKeys = ['cleanCode', 'eyeForDesign', 'fastLearner', 'problemSolver'] as const;

  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        {/* Titre de section */}
        <SectionTitle
          label={t.about.label}
          title={t.about.title}
          highlight={t.about.titleHighlight}
          subtitle={t.about.subtitle}
        />

        {/* Grille 2 colonnes : Bio + Carte info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-20 md:mb-28">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            <p className="text-base md:text-lg leading-relaxed text-secondary">
              {t.about.bio}
            </p>
            <p className="text-base md:text-lg leading-relaxed text-secondary">
              {t.about.bio2}
            </p>
          </motion.div>

          {/* Carte info */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4 p-6 md:p-8 rounded-2xl bg-surface border border-border"
          >
            <ul className="flex flex-col gap-5">
              {infoItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.label}
                    className="flex items-center justify-between gap-4 pb-5 border-b border-border last:border-0 last:pb-0"
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        size={16}
                        className={cn(
                          'text-secondary',
                          item.accent && 'text-green-400'
                        )}
                      />
                      <span className="text-xs uppercase tracking-widest text-secondary">
                        {item.label}
                      </span>
                    </div>
                    <span className="text-sm text-primary font-medium text-right">
                      {item.value}
                    </span>
                  </li>
                );
              })}
            </ul>

            <a
              href="#"
              download
              className="mt-4 inline-flex items-center justify-center gap-2 w-full py-3 rounded-full border border-border hover:border-border-hover hover:bg-surface-light transition-all duration-300 text-sm font-medium"
            >
              <Download size={16} />
              {t.about.downloadCV}
            </a>
          </motion.div>
        </div>

        {/* Features */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-col gap-8"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-secondary">
            {t.about.featuresLabel}
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featureKeys.map((key) => {
              const featureData = features.find(
                (f) => f.title.toLowerCase().replace(/\s/g, '') === key.toLowerCase()
              );
              // Fallback sur l'index si pas de match par titre
              const fallbackIndex = featureKeys.indexOf(key);
              const icon = featureData?.icon || features[fallbackIndex]?.icon;
              const Icon = icon;

              return (
                <motion.div
                  key={key}
                  variants={itemVariants}
                  className="card-surface flex flex-col gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-surface-light border border-border flex items-center justify-center group-hover:border-border-hover transition-colors">
                    {Icon && <Icon size={18} className="text-secondary group-hover:text-primary transition-colors" />}
                  </div>
                  <h3 className="text-sm font-semibold text-primary">
                    {t.about.features[key].title}
                  </h3>
                  <p className="text-xs text-secondary leading-relaxed">
                    {t.about.features[key].description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}