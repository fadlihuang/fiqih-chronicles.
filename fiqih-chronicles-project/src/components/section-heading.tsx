export function SectionHeading({ kicker, title, description }: { kicker: string; title: string; description?: string }) {
  return <div className="mb-10 max-w-2xl"><p className="eyebrow mb-4">{kicker}</p><h2 className="display-title text-4xl sm:text-5xl">{title}</h2>{description && <p className="muted mt-5 leading-7">{description}</p>}</div>;
}