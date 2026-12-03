import { ArrowUp, Heart } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { socialLinks } from '../../data/social';
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
} from '../ui/BrandIcons';

const socialIcons: Record<string, typeof GithubIcon> = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  Instagram: InstagramIcon,
};

const navLinks = [
  { key: 'about', href: '#about' },
  { key: 'skills', href: '#skills' },
  { key: 'experience', href: '#experience' },
  { key: 'projects', href: '#projects' },
  { key: 'contact', href: '#contact' },
] as const;

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-border bg-surface/30">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-10">
          {/* Colonne gauche : logo + tagline */}
          <div className="flex flex-col gap-4">
            <a
              href="#"
              className="text-lg font-bold tracking-tight text-primary hover:text-secondary transition-colors w-fit"
            >
              <span className="text-secondary">&lt;</span>
              PHT
              <span className="text-secondary">/&gt;</span>
            </a>
            <p className="text-xs text-secondary leading-relaxed max-w-xs">
              {t.footer.tagline}
            </p>
          </div>

          {/* Colonne milieu : navigation */}
          <div className="flex flex-col gap-4 md:items-center">
            <span className="text-[10px] uppercase tracking-widest text-secondary/70 font-mono">
              Navigation
            </span>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 md:justify-center">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-xs text-secondary hover:text-primary transition-colors"
                  >
                    {t.nav[link.key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne droite : socials */}
          <div className="flex flex-col gap-4 md:items-end">
            <span className="text-[10px] uppercase tracking-widest text-secondary/70 font-mono">
              {t.contact.socialLabel}
            </span>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.name] || GithubIcon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-secondary hover:text-primary hover:border-border-hover hover:bg-surface-light transition-all duration-300"
                  >
                    <Icon size={14} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Ligne de séparation + copyright */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-secondary text-center md:text-left">
            © {year} Prince Hakim's Stack'. {t.footer.rights}
          </p>

          <p className="text-xs text-secondary inline-flex items-center gap-1.5">
            {t.footer.madeWith}
            <Heart size={10} className="text-red-500/70 fill-red-500/70" />
          </p>

          <button
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 text-xs text-secondary hover:text-primary transition-colors"
            aria-label={t.footer.backToTop}
          >
            {t.footer.backToTop}
            <ArrowUp
              size={12}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}