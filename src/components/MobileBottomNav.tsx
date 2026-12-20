import { NavLink } from 'react-router-dom';
import { FolderKanban, Home, Image, Mail, User } from 'lucide-react';
import { motion } from 'framer-motion';

const MOBILE_TABS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/gallery', label: 'Gallery', icon: Image },
  { to: '/about', label: 'About', icon: User },
  { to: '/contact', label: 'Contact', icon: Mail },
];

export function MobileBottomNav() {
  return (
    <nav
      aria-label="Mobile quick navigation"
      className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-emerald-500/25 bg-[#030705]/92 backdrop-blur-xl shadow-[0_-10px_30px_rgba(0,0,0,0.45)] lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 px-2 pt-1.5 pb-1.5">
        {MOBILE_TABS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `relative flex min-h-[52px] flex-col items-center justify-center gap-1 rounded-xl px-1 text-[11px] font-medium transition-colors active:scale-95 ${
                isActive ? 'text-[#34D399]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="mobile-bottom-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-x-2 inset-y-1 rounded-xl bg-[#10B981]/14 ring-1 ring-inset ring-emerald-500/35"
                  />
                )}
                <Icon className="relative z-10 h-5 w-5" strokeWidth={isActive ? 2.2 : 1.8} />
                <span className="relative z-10 leading-none tracking-tight">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
