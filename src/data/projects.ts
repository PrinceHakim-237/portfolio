export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Fire Alert',
    description:
      'Système intelligent de détection des flammes en temps réel, conçu pour alerter rapidement en cas de départ de feu et prévenir les risques d\'incendie.',
    tags: ['C#', 'Python', 'IoT'],
    image: '../images/Logo.png',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'GeoCasa App',
    description:
      'Plateforme de gestion foncière et cadastrale permettant de centraliser les données, suivre les parcelles et faciliter les démarches administratives.',
    tags: ['React', 'TypeScript', 'Tailwind'],
    image: '../images/Accueil.png',
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    id: 3,
    title: 'Prochain projet',
    description:
      'Un nouveau projet est en cours de développement. Restez à l\'écoute pour découvrir bientôt ce sur quoi je travaille.',
    tags: ['À venir'],
    image: '../images/3D.png',
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
];