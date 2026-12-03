import { Code2, Eye, Zap, Puzzle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const features: Feature[] = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Readable, maintainable code with a focus on best practices.',
  },
  {
    icon: Eye,
    title: 'Eye for Design',
    description: 'Every pixel matters. Attention to detail in every interface.',
  },
  {
    icon: Zap,
    title: 'Fast Learner',
    description: 'Quick to adapt to new tools, frameworks, and technologies.',
  },
  {
    icon: Puzzle,
    title: 'Problem Solver',
    description: 'Breaking down complex problems into elegant solutions.',
  },
];