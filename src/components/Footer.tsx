import { Link } from 'react-router-dom';
import { Github, Instagram, Mail, ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

const FOOTER_COLUMNS = [
  {
    heading: 'Explore',
    links: [
      { to: '/', label: 'Home' },
      { to: '/about', label: 'About Me' },
      { to: '/education', label: 'Education' },
      { to: '/skills', label: 'Skills & Expertise' },
      { to: '/projects', label: 'Projects' },
    ],
  },
  {
    heading: 'Journey',
    links: [
      { to: '/experience', label: 'Experience & Leadership' },
      { to: '/achievements', label: 'Achievements & Awards' },
      { to: '/gallery', label: 'Gallery' },
      { to: '/vision', label: 'My Vision' },
      { to: '/contact', label: 'Contact' },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-emerald-900/45 bg-[#030705]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          {/* Identity column */}
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-3 font-display text-xl font-semibold tracking-tight text-[#F8FAFC] hover:text-[#34D399] transition-colors"
            >
              <img
                src="/assets/aistudio/image_d5a744c8.png"
                alt="Dilshad Ansari logo"
                className="h-9 w-9 rounded-lg bg-white p-0.5 object-contain ring-1 ring-emerald-500/45 shrink-0"
              />
              <span>{personalInfo.name.toUpperCase()}</span>
            </Link>
            <p className="text-sm text-[#94A3B8] leading-relaxed max-w-sm">
              {personalInfo.headline}
            </p>
            <p className="text-xs text-slate-500 max-w-sm">
              {personalInfo.brandMessage}
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              {personalInfo.contact.whatsapp.enabled && personalInfo.contact.whatsapp.url && (
                <a
                  href={personalInfo.contact.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex items-center gap-1.5 text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              )}
              <a
                href={personalInfo.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-1.5 text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile"
                className="inline-flex items-center gap-1.5 text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                <Instagram className="h-4 w-4" />
                <span>Instagram</span>
              </a>
              <a
                href={`mailto:${personalInfo.contact.email}`}
                aria-label="Send email"
                className="inline-flex items-center gap-1.5 text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Navigation columns — side-by-side on mobile */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading} className="space-y-3">
                <h3 className="text-sm font-semibold text-[#F8FAFC]">{col.heading}</h3>
                <ul className="space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Direct contact column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">Get in Touch</h3>
            <p className="text-sm text-[#94A3B8]">{personalInfo.location}</p>
            <div className="flex flex-col gap-2">
              <a
                href={personalInfo.contact.phoneHref}
                className="inline-flex items-center gap-1.5 text-sm text-[#34D399] hover:underline tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 shrink-0" />
                <span>{personalInfo.contact.phone}</span>
              </a>
              <a
                href={`mailto:${personalInfo.contact.email}`}
                className="inline-flex items-center gap-1 text-sm text-[#34D399] hover:underline break-all"
              >
                <span>{personalInfo.contact.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-emerald-900/40 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            © {year} {personalInfo.name}. All Rights Reserved.
          </p>
          <p>{personalInfo.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
