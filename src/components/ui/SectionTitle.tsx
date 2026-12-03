import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface SectionTitleProps {
  label?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionTitle({
  label,
  title,
  highlight,
  subtitle,
  align = 'center',
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 mb-12 md:mb-20',
        align === 'center' ? 'items-center text-center' : 'items-start text-left'
      )}
    >
      {label && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="badge"
        >
          <span className="w-1 h-1 rounded-full bg-white/60" />
          {label}
        </motion.span>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.05]"
      >
        {title}
        {highlight && (
          <>
            {' '}
            <span className="font-bold">{highlight}</span>
          </>
        )}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={cn(
            'text-sm md:text-base text-secondary max-w-2xl leading-relaxed',
            align === 'center' && 'mx-auto'
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}