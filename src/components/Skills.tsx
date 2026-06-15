import { skillCategories } from '../data/portfolio';
import { card, container, section, sectionAlt, tag } from '../lib/classes';
import SectionHeading from './SectionHeading';

export default function Skills() {
  return (
    <section className={`${section} ${sectionAlt}`} id="skills">
      <div className={container}>
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I work with"
          description="A balanced toolkit across frontend engineering, API integration, and modern web practices."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category) => (
            <article key={category.title} className={card}>
              <h3 className="mb-4 text-lg font-semibold">{category.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li key={skill} className={tag}>
                    {skill}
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
