export default function TechBadges({ items, label = "Technologies" }: { items: string[]; label?: string }) {
  return (
    <ul className="tech-badges" aria-label={label}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
