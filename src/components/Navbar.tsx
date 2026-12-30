import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Award,
  Briefcase,
  ChevronDown,
  Compass,
  Cpu,
  FolderKanban,
  GraduationCap,
  Home as HomeIcon,
  Image,
  Mail,
  MessageCircle,
  Phone,
  User,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { personalInfo } from '../data/personalInfo';
import { PWAInstallButton } from './PWAInstallButton';

const PRIMARY_LINKS = [
  { to: '/about', label: 'About' },
  { to: '/education', label: 'Education' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
];

const MORE_LINKS = [
  { to: '/achievements', label: 'Achievements & Awards' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/vision', label: 'My Vision' },
];

const MOBILE_APP_SHORTCUTS = [
  { to: '/', label: 'Home', icon: HomeIcon, end: true },
  { to: '/about', label: 'About Me', icon: User },
  { to: '/education', label: 'Education', icon: GraduationCap },
  { to: '/skills', label: 'Skills', icon: Cpu },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/experience', label: 'Experience', icon: Briefcase },
  { to: '/achievements', label: 'Awards', icon: Award },
  { to: '/gallery', label: 'Gallery', icon: Image },
  { to: '/vision', label: 'My Vision', icon: Compass },
  { to: '/contact', label: 'Contact', icon: Mail },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const isMoreActive = MORE_LINKS.some((item) => location.pathname === item.to);

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const showWhatsapp =
    personalInfo.contact.whatsapp.enabled && Boolean(personalInfo.contact.whatsapp.url);

  return (
    <header
      className={`sticky top-0 z-40 w-full px-3 pt-2.5 pb-1 sm:px-6 transition-all duration-200 ${
        scrolled ? 'bg-transparent' : 'bg-[#050505]/70 backdrop-blur-sm'
      }`}
    >
      <div
        className={`mx-auto flex h-[54px] lg:h-[58px] max-w-[1380px] items-center justify-between gap-2.5 rounded-full px-3.5 sm:gap-8 sm:px-6 transition-all duration-200 ${
          scrolled
            ? 'liquid-glass-dock shadow-[0_14px_40px_rgba(0,0,0,0.65)]'
            : 'border border-white/15 bg-[#0A0A0C]/88 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
        }`}
      >
        {/* Zone 1: Clean DILLU app icon + brand mark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 font-display text-[15px] font-semibold tracking-tight text-[#F5F5F5] whitespace-nowrap shrink-0 hover:text-[#7DFF8B] transition-colors sm:text-base"
        >
          <img
            src="/pwa-192x192.png"
            alt="Dilshad Ansari logo"
            className="h-7 w-7 rounded-full bg-[#0A0B0A] object-cover ring-1 ring-white/35 shrink-0"
          />
          <span>{personalInfo.brandMark}</span>
        </Link>

        {/* Zone 2: Concise single-line desktop nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          {PRIMARY_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#F8FAFC]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-[#34D399]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          {/* More dropdown for secondary pages */}
          <div ref={moreRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className={`relative flex items-center gap-1 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isMoreActive || moreOpen
                  ? 'text-[#F8FAFC]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              <span>More</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  moreOpen ? 'rotate-180' : ''
                }`}
              />
              {isMoreActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-px bg-[#34D399]"
                />
              )}
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  role="menu"
                  className="absolute right-0 mt-3 w-56 rounded-xl bg-[#07130C] border border-emerald-900/55 p-1.5 shadow-xl shadow-black/50"
                >
                  {MORE_LINKS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      className={({ isActive }) =>
                        `block rounded-lg px-3.5 py-2.5 text-sm transition-colors whitespace-nowrap ${
                          isActive
                            ? 'bg-[#10B981]/15 text-[#F8FAFC] font-medium'
                            : 'text-[#94A3B8] hover:bg-emerald-950/70 hover:text-[#F8FAFC]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Zone 3: Desktop CTA + Mobile Install & App Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="lg:hidden">
            <PWAInstallButton variant="compact" />
          </div>

          <Link
            to="/contact"
            className="hidden lg:inline-flex items-center justify-center rounded-lg bg-[#10B981] px-4 py-2 text-sm font-semibold text-[#021208] hover:bg-[#34D399] transition-colors whitespace-nowrap shrink-0"
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F5F5] active:scale-95 transition-all hover:border-[#7DFF8B] lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5 text-[#7DFF8B]" />
            ) : (
              <span aria-hidden="true" className="flex w-5 flex-col gap-1.5">
                <span className="block h-[1.5px] w-full bg-[#F5F5F5]" />
                <span className="block h-[1.5px] w-full bg-[#F5F5F5]" />
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile App Menu Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-emerald-900/50 bg-[#040A07]/98 backdrop-blur-2xl shadow-2xl"
          >
            <div className="mx-auto max-w-md px-4 py-4 space-y-4 max-h-[calc(100dvh-120px)] overflow-y-auto">
              {/* Profile Mini Card */}
              <div className="flex items-center gap-3.5 rounded-2xl border border-emerald-900/55 bg-[#07130C]/85 p-3">
                <img
                  src={personalInfo.profilePhotoUrl || '/pwa-192x192.png'}
                  alt={personalInfo.name}
                  className="h-12 w-12 rounded-xl object-cover object-top ring-1 ring-emerald-500/45 shrink-0"
                />
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-[#F8FAFC]">
                    {personalInfo.name}
                  </p>
                  <p className="truncate text-xs text-[#6EE7B7]">
                    Class 12 · Darul Huda (DHIU)
                  </p>
                </div>
              </div>

              {/* In-App Install Banner (auto-hides when installed) */}
              <PWAInstallButton variant="drawer" />

              {/* 2-column App Shortcuts Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                {MOBILE_APP_SHORTCUTS.map(({ to, label, icon: Icon, end }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    className={({ isActive }) =>
                      `flex min-h-[48px] items-center gap-2.5 rounded-xl border px-3.5 text-sm font-medium active:scale-[0.97] transition-all ${
                        isActive
                          ? 'border-emerald-500/50 bg-[#10B981]/15 text-[#34D399]'
                          : 'border-emerald-900/45 bg-[#07130C]/60 text-[#CBD5E1] hover:border-emerald-700/60 hover:text-[#F8FAFC]'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{label}</span>
                  </NavLink>
                ))}
              </div>

              {/* Direct Quick Contact Row */}
              <div className="grid grid-cols-3 gap-2 border-t border-emerald-900/45 pt-3.5">
                <a
                  href={personalInfo.contact.phoneHref}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-emerald-900/50 bg-[#07130C]/75 text-xs font-medium text-[#F8FAFC] active:scale-95 transition-transform"
                >
                  <Phone className="h-3.5 w-3.5 text-[#34D399]" />
                  <span>Call</span>
                </a>
                {showWhatsapp && (
                  <a
                    href={personalInfo.contact.whatsapp.url as string}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-emerald-900/50 bg-[#07130C]/75 text-xs font-medium text-[#F8FAFC] active:scale-95 transition-transform"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#34D399]" />
                    <span>WhatsApp</span>
                  </a>
                )}
                <a
                  href={`mailto:${personalInfo.contact.email}`}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-emerald-900/50 bg-[#07130C]/75 text-xs font-medium text-[#F8FAFC] active:scale-95 transition-transform"
                >
                  <Mail className="h-3.5 w-3.5 text-[#34D399]" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
