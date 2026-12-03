import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import type { Project } from '../../data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.1,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const { t } = useLanguage();

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className="group relative flex flex-col rounded-2xl bg-surface border border-border overflow-hidden transition-all duration-500 hover:border-border-hover hover:bg-surface-light"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-background">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Overlay au survol */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Liens overlay */}
        <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
          {project.githubUrl && project.githubUrl !== '#' && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.projects.viewGithub} — ${project.title}`}
              className="w-9 h-9 rounded-full bg-background/80 backdrop-blur-md border border-border flex items-center justify-center text-primary hover:bg-white hover:text-black transition-all duration-300"
            >
              <Code2 size={16} />
            </a>
          )}
          {project.liveUrl && project.liveUrl !== '#' && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.projects.viewProject} — ${project.title}`}
              className="w-9 h-9 rounded-full bg-background/80 backdrop-blur-md border border-border flex items-center justify-center text-primary hover:bg-white hover:text-black transition-all duration-300"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      {/* Contenu */}
      <div className="flex flex-col gap-4 p-6">
        {/* Titre + flèche */}
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold text-primary leading-tight">
            {project.title}
          </h3>
          <ArrowUpRight
            size={18}
            className="text-secondary shrink-0 mt-1 transition-all duration-300 group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </div>

        {/* Description */}
        <p className="text-sm text-secondary leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider rounded-full bg-background border border-border text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA */}
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-secondary hover:text-primary transition-colors"
        >
          {t.projects.viewProject}
          <ArrowUpRight size={14} />
        </a>
      </div>
    </motion.article>
  );
}