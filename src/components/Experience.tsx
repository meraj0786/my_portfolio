import { experiences } from '../data/portfolio';
import { bulletItem, card, container, section, tag } from '../lib/classes';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section className={section} id="experience">
      <div className={container}>
        <SectionHeading
          eyebrow="Experience"
          title="Professional journey"
          description="Delivering production-ready React applications in Agile teams across insurance and enterprise domains."
        />

        <div className="grid gap-6">
          {experiences.map((job, index) => (
            <article key={job.company} className="grid gap-4 md:grid-cols-[56px_1fr]">
              <div className="hidden md:grid md:place-items-start" aria-hidden="true">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-emerald-500/25 bg-emerald-500/10 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  {index + 1}
                </span>
              </div>

              <div className={card}>
                <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="mb-1 text-lg font-semibold">{job.role}</h3>
                    <p className="font-medium text-slate-900 dark:text-slate-100">{job.company}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{job.location}</p>
                  </div>
                  <span className={`${tag} h-fit whitespace-nowrap`}>{job.period}</span>
                </div>

                <ul className="grid gap-3">
                  {job.highlights.map((item) => (
                    <li key={item} className={bulletItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
