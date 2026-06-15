type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="mb-3 font-bold text-xl uppercase tracking-widest text-emerald-600 dark:text-cyan-400">
        {eyebrow}
      </p>
      <h2 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {description && (
        <p className="text-lg text-slate-600 dark:text-slate-400">{description}</p>
      )}
    </div>
  );
}
