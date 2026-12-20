import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { personalInfo } from '../data/personalInfo';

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

const ALL_MOBILE_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Me' },
  { to: '/education', label: 'Education' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience & Leadership' },
  { to: '/achievements', label: 'Achievements & Awards' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/vision', label: 'My Vision' },
  { to: '/contact', label: 'Contact' },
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

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-[#030705]/92 backdrop-blur-md border-b border-emerald-500/25 shadow-[0_8px_30px_rgba(16,185,129,0.08)]'
          : 'bg-[#030705]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-8 sm:px-8">
        {/* Zone 1: Single-line brand mark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-display text-base font-semibold tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0 hover:text-[#34D399] transition-colors sm:gap-2.5 sm:text-lg"
        >
          <img
            src="/assets/aistudio/image_d5a744c8.png"
            alt="Dilshad Ansari logo"
            className="h-8 w-8 rounded-lg bg-white p-0.5 object-contain ring-1 ring-emerald-500/45 shadow-[0_0_16px_rgba(16,185,129,0.22)] shrink-0"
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

        {/* Zone 3: Single primary action on desktop + hamburger on mobile */}
        <div className="flex items-center gap-3 shrink-0">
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#F8FAFC] hover:bg-[#07130C] transition-colors lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile full-width navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-emerald-900/45 bg-[#030705]/98 backdrop-blur-lg"
          >
            <div className="mx-auto max-w-6xl px-5 py-4 space-y-1 max-h-[calc(100vh-4rem)] overflow-y-auto">
              {ALL_MOBILE_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#07130C] text-[#34D399]'
                        : 'text-[#94A3B8] hover:bg-[#07130C]/70 hover:text-[#F8FAFC]'
                    }`
                  }
                >
                  <span>{link.label}</span>
                </NavLink>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
