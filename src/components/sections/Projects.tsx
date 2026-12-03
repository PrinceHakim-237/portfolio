import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { SectionTitle } from '../ui/SectionTitle';
import { ProjectCard } from '../ui/ProjectCard';
import { projects } from '../../data/projects';

export function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="section-padding relative">
      <div className="container-custom">
        {/* Titre */}
        <SectionTitle
          label={t.projects.label}
          title={t.projects.title}
          highlight={t.projects.titleHighlight}
          subtitle={t.projects.subtitle}
        />

        {/* Grille */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* CTA voir tous les projets */}
        {projects.length > 3 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center mt-12 md:mt-16"
          >
            <a
              href="hhttps://github.com/PrinceHakim-237/[MON_GITHUB]"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-sm"
            >
              {t.projects.viewAll}
              <ArrowRight size={16} />
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}