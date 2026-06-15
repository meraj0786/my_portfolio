import { useEffect, useState } from 'react';
import { navLinks, personalInfo } from '../data/portfolio';
import { container, iconButton } from '../lib/classes';
import ThemeToggle from './ThemeToggle';

const navLinkClass =
  'rounded-full px-3.5 py-2 text-slate-600 transition hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-100';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-50 h-[72px] border-b transition-all duration-300 ${
        scrolled
          ? 'border-slate-200/70 bg-slate-50/90 backdrop-blur-xl dark:border-slate-800/60 dark:bg-slate-950/85'
          : 'border-transparent'
      }`}
    >
      <div className={`${container} flex h-full items-center justify-between gap-4`}>
        <button
          type="button"
          className="flex items-center gap-3 border-none bg-transparent text-slate-900 dark:text-slate-100"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 text-sm font-bold text-slate-950">
            MA
          </span>
          <span className="font-semibold">{personalInfo.name}</span>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              className={navLinkClass}
              onClick={() => handleNavClick(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            className={`${iconButton} relative flex flex-col justify-center gap-1.5 p-2.5 md:hidden`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span
              className={`block h-0.5 w-full rounded-full bg-current transition ${
                menuOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-full rounded-full bg-current transition ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-full rounded-full bg-current transition ${
                menuOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="fixed inset-x-0 top-[72px] bottom-0 z-40 flex flex-col gap-1 overflow-y-auto border-t border-slate-200/70 bg-slate-50/98 p-4 md:hidden dark:border-slate-800/60 dark:bg-slate-950/98"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              className={`${navLinkClass} text-left md:text-center`}
              onClick={() => handleNavClick(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
