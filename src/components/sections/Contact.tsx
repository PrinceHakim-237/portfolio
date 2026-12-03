import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Check, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { SectionTitle } from '../ui/SectionTitle';
import { socialLinks, contactInfo } from '../../data/social';
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
} from '../ui/BrandIcons';
import { cn } from '../../lib/utils';

const socialIcons: Record<string, typeof GithubIcon> = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  Instagram: InstagramIcon,
};

type FormStatus = 'idle' | 'sending' | 'success';

export function Contact() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<FormStatus>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus('sending');

    setTimeout(() => {
      const mailtoLink = `mailto:${contactInfo.email}?subject=Contact de ${form.name}&body=${encodeURIComponent(
        form.message + '\n\n— ' + form.name + ' (' + form.email + ')'
      )}`;
      window.location.href = mailtoLink;

      setStatus('success');
      setForm({ name: '', email: '', message: '' });

      setTimeout(() => setStatus('idle'), 4000);
    }, 800);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="container-custom">
        <SectionTitle
          label={t.contact.label}
          title={t.contact.title}
          highlight={t.contact.titleHighlight}
          subtitle={t.contact.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            <div className="flex flex-col gap-3">
              <span className="text-[10px] uppercase tracking-widest text-secondary/70 font-mono">
                {t.contact.emailLabel}
              </span>
              <a
                href={`mailto:${contactInfo.email}`}
                className="group inline-flex items-center gap-2 text-base md:text-lg text-primary hover:text-secondary transition-colors"
              >
                <Mail size={16} className="text-secondary" />
                <span className="border-b border-border group-hover:border-border-hover transition-colors pb-0.5">
                  {contactInfo.email}
                </span>
              </a>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-[10px] uppercase tracking-widest text-secondary/70 font-mono">
                {t.contact.locationLabel}
              </span>
              <span className="inline-flex items-center gap-2 text-base md:text-lg text-primary">
                <MapPin size={16} className="text-secondary" />
                {contactInfo.location}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-[10px] uppercase tracking-widest text-secondary/70 font-mono">
                {t.contact.socialLabel}
              </span>
              <ul className="flex flex-col gap-2">
                {socialLinks.map((social) => {
                  const Icon = socialIcons[social.name] || GithubIcon;
                  return (
                    <li key={social.name}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-sm text-secondary hover:text-primary transition-colors"
                      >
                        <Icon size={14} />
                        {social.label}
                        <ArrowUpRight
                          size={12}
                          className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 card-surface flex flex-col gap-5"
          >
            <div className="flex flex-col gap-2">
              <label
                htmlFor="contact-name"
                className="text-[10px] uppercase tracking-widest text-secondary/70 font-mono"
              >
                {t.contact.form.name}
              </label>
              <input
                id="contact-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={t.contact.form.namePlaceholder}
                required
                className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-primary placeholder:text-secondary/40 focus:outline-none focus:border-border-hover transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="contact-email"
                className="text-[10px] uppercase tracking-widest text-secondary/70 font-mono"
              >
                {t.contact.form.email}
              </label>
              <input
                id="contact-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder={t.contact.form.emailPlaceholder}
                required
                className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-primary placeholder:text-secondary/40 focus:outline-none focus:border-border-hover transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="contact-message"
                className="text-[10px] uppercase tracking-widest text-secondary/70 font-mono"
              >
                {t.contact.form.message}
              </label>
              <textarea
                id="contact-message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder={t.contact.form.messagePlaceholder}
                required
                rows={4}
                className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-primary placeholder:text-secondary/40 focus:outline-none focus:border-border-hover transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending' || status === 'success'}
              className={cn(
                'mt-2 inline-flex items-center justify-center gap-2 w-full py-3 rounded-full font-medium text-sm transition-all duration-300',
                status === 'success'
                  ? 'bg-green-500 text-white cursor-default'
                  : 'bg-white text-black hover:bg-gray-200 hover:scale-[1.01] active:scale-[0.99]',
                status === 'sending' && 'opacity-70 cursor-wait'
              )}
            >
              {status === 'sending' && (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-black/20 border-t-black animate-spin" />
                  {t.contact.form.sending}
                </>
              )}
              {status === 'success' && (
                <>
                  <Check size={16} />
                  {t.contact.form.success}
                </>
              )}
              {status === 'idle' && (
                <>
                  <Send size={16} />
                  {t.contact.form.submit}
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}