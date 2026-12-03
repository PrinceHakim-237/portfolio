import { profile } from './profile';

export interface SocialLink {
  name: string;
  url: string;
  label: string;
}

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: profile.socials.github || '#',
    label: 'GitHub',
  },
  {
    name: 'LinkedIn',
    url: profile.socials.linkedin,
    label: 'LinkedIn',
  },
  {
    name: 'Instagram',
    url: profile.socials.instagram,
    label: 'Instagram',
  },
];

export const contactInfo = {
  email: profile.email,
  location: profile.location,
};