import { strengths, summary } from '../data/portfolio';
import { bulletItem, card, container, section } from '../lib/classes';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section className={section} id="about">
      <div className={container}>
        <SectionHeading
          eyebrow="About Me"
          title="Building interfaces that are fast, accessible, and user-focused"
        />

        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className={card}>
            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400">{summary}</p>
          </div>

          <div className={card}>
            <h3 className="mb-4 text-lg font-semibold">Core Strengths</h3>
            <ul className="grid gap-3">
              {strengths.map((item) => (
                <li key={item} className={bulletItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
