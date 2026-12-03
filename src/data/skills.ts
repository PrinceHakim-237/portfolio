export interface SkillCategory {
  key: 'languages' | 'frameworks' | 'styling' | 'tools';
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    key: 'languages',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'C++'],
  },
  {
    key: 'frameworks',
    skills: ['React', 'Next.js', 'Redux Toolkit', 'Laravel'],
  },
  {
    key: 'styling',
    skills: ['Tailwind CSS', 'Bootstrap', 'Framer Motion', 'CSS Modules'],
  },
  {
    key: 'tools',
    skills: ['Git & GitHub', 'Figma / XD', 'REST APIs', 'MySQL', 'Supabase'],
  },
];