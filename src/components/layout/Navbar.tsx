import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { cn } from '../../lib/utils';

const navLinks = [
  { key: 'about', href: '#about' },
  { key: 'skills', href: '#skills' },
  { key: 'experience', href: '#experience' },
  { key: 'projects', href: '#projects' },
  { key: 'contact', href: '#contact' },
] as const;

export function Navbar() {
  const { t, isRTL } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Ferme le menu mobile au changement de langue
  useEffect(() => {
    setMobileOpen(false);
  }, [isRTL]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-background/80 backdrop-blur-xl border-b border-border'
          : 'bg-transparent'
      )}
    >
      <nav className="container-custom flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a
          href="#"
          className="text-lg font-bold tracking-tight text-primary hover:text-secondary transition-colors"
          aria-label="Retour en haut"
        >
          <span className="text-secondary">&lt;</span>
          PHT
          <span className="text-secondary">/&gt;</span>
        </a>

        {/* Liens desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.key}>
              <a
                href={link.href}
                className="text-xs font-medium uppercase tracking-widest text-secondary hover:text-primary transition-colors"
              >
                {t.nav[link.key]}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions droite */}
        <div className="hidden md:flex items-center gap-4">
          <LanguageSwitcher />
          <a
            href="#contact"
            className="px-4 py-2 text-xs font-medium uppercase tracking-wider text-primary border border-border rounded-full hover:border-border-hover hover:bg-surface-light transition-all duration-300"
          >
            {t.nav.resume}
          </a>
        </div>

        {/* Bouton menu mobile */}
        <button
          className="md:hidden text-primary p-2"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Menu mobile */}
      <div
        className={cn(
          'md:hidden overflow-hidden transition-all duration-300 bg-background/95 backdrop-blur-xl border-b border-border',
          mobileOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <ul className="container-custom flex flex-col gap-4 py-6">
          {navLinks.map((link) => (
            <li key={link.key}>
              <a
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-medium uppercase tracking-widest text-secondary hover:text-primary transition-colors"
              >
                {t.nav[link.key]}
              </a>
            </li>
          ))}
          <li className="pt-4 border-t border-border flex items-center justify-between">
            <LanguageSwitcher />
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="px-4 py-2 text-xs font-medium uppercase tracking-wider text-primary border border-border rounded-full"
            >
              {t.nav.resume}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}