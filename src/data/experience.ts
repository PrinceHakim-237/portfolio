export interface ExperienceItem {
  id: number;
  type: 'work' | 'education';
  role: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  tags?: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 1,
    type: 'work',
    role: 'Stagiaire Développeur',
    organization: 'GeoCasa GROUP',
    location: 'Yaoundé, Cameroun',
    period: 'Juin 2026 — Juillet 2026',
    description:
      'Participation au développement de la plateforme GeoCasa de gestion foncière et cadastrale. Contribution à la conception et à l\'intégration de nouvelles fonctionnalités.',
    tags: ['React', 'JavaScript', 'UI/UX'],
  },
  {
    id: 2,
    type: 'education',
    role: 'DEC en Développement d\'Application',
    organization: 'Institut Universitaire de la Côte',
    location: 'Douala, Cameroun',
    period: '2024 — 2026',
    description:
      'Formation complète en développement d\'applications, couvrant le front-end, le back-end, les bases de données et la gestion de projet. Réalisation de plusieurs projets académiques.',
    tags: ['Développement Web', 'Programmation', 'Bases de données'],
  },
  {
    id: 3,
    type: 'work',
    role: 'Stagiaire',
    organization: 'INOV Cameroon',
    location: 'Douala, Cameroun',
    period: 'Décembre 2023 — Janvier 2024',
    description:
      'Première immersion professionnelle dans le secteur du numérique. Découverte des méthodologies de travail en équipe et des outils professionnels.',
    tags: ['Stage', 'Initiation'],
  },
];