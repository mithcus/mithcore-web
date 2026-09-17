export function SectionHeading({ id, label, title, description }: {
  id: string; label: string; title: string; description?: string;
}) {
  return <div className="section-heading">
    <div><p className="eyebrow">{label}</p><h2 id={id}>{title}</h2></div>
    {description && <p className="section-intro">{description}</p>}
  </div>;
}
