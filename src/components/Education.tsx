import { education } from '../data/portfolio';
import { card, container, section } from '../lib/classes';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section className={section} id="education">
      <div className={container}>
        <SectionHeading eyebrow="Education" title="Academic background" />

        {education.map((edu) => (
          <article key={edu.degree} className={`${card} flex items-center gap-5 mb-4`}>
          <div
            className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-emerald-500/10 text-3xl"
            aria-hidden="true"
          >
            🎓
          </div>
          <div>
            <h3 className="mb-1 text-xl font-semibold">{edu.degree}</h3>
            <p className="mb-3 text-slate-600 dark:text-slate-400">{edu.institution}</p>
            <div className="flex flex-wrap gap-3 text-sm text-slate-600 dark:text-slate-400">
              <span>{edu.period}</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                {edu.score_type}: {edu.gpa}
              </span>
            </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
