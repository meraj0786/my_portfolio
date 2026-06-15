import { projects } from '../data/portfolio';
import { bulletItem, card, container, section, sectionAlt, tagAccent } from '../lib/classes';
import SectionHeading from './SectionHeading';

export default function Projects() {
  return (
    <section className={`${section} ${sectionAlt}`} id="projects">
      <div className={container}>
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="Enterprise-scale React applications with complex state, API integrations, and data-heavy workflows."
        />

        <div className="grid gap-5 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className={`${card} flex flex-col gap-4 transition hover:-translate-y-1 hover:border-emerald-500/25`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="mb-1 text-lg font-semibold">{project.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{project.period}</p>
                </div>
                {'link' in project && project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-sm font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                  >
                    Visit
                  </a>
                )}
              </div>

              <p className="text-slate-600 dark:text-slate-400">{project.description}</p>

              <ul className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li key={tech} className={tagAccent}>
                    {tech}
                  </li>
                ))}
              </ul>

              <ul className="mt-auto grid gap-3">
                {project.highlights.map((item) => (
                  <li key={item} className={bulletItem}>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
