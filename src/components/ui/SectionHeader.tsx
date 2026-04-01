interface SectionHeaderProps {
  label?: string;
  title: string;
  highlight?: string;
  description?: string;
}

export default function SectionHeader({
  label,
  title,
  highlight,
  description,
}: SectionHeaderProps) {
  return (
    <div className="text-center mb-12">
      {label && (
        <p className="text-gold/70 text-sm tracking-[0.3em] uppercase mb-3">{label}</p>
      )}
      <h2 className="font-cormorant text-4xl text-cream">
        {title} {highlight && <span className="text-gold">{highlight}</span>}
      </h2>
      {description && (
        <p className="text-cream/50 mt-4 max-w-xl mx-auto">{description}</p>
      )}
    </div>
  );
}
