import { personalInfo } from '../data/portfolio';
import { container } from '../lib/classes';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/70 py-6 dark:border-slate-800/60">
      <div
        className={`${container} flex flex-col items-center justify-between gap-4 text-sm text-slate-600 sm:flex-row dark:text-slate-400`}
      >
        <p>
          © {year} {personalInfo.name}. Built with React, TypeScript & Tailwind CSS.
        </p>
        <button
          type="button"
          className="border-none bg-transparent text-slate-600 transition hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
