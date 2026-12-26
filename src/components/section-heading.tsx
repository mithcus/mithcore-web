export function SectionHeading({ id, label, title }: { id: string; label: string; title: string }) {
  return <div className="section-heading">
    <p className="eyebrow">{label}</p>
    <h2 id={id}>{title}</h2>
  </div>;
}
