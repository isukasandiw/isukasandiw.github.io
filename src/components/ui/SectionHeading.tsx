export default function SectionHeading({ id, title, description }: { id: string; title: string; description: string }) {
  return (
    <div className="mb-8 max-w-2xl">
      <h2 id={id} className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{title}</h2>
      <p className="mt-3 leading-relaxed text-text-secondary">{description}</p>
    </div>
  );
}
