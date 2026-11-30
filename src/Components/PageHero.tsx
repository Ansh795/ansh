
interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  description?: string;
}

function PageHero({
  eyebrow,
  title,
  subtitle,
  description,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      {eyebrow && <p className="page-hero-eyebrow">{eyebrow}</p>}

      <h1>{title}</h1>

      {subtitle && <h2>{subtitle}</h2>}

      {description && <p>{description}</p>}
    </section>
  );
}

export default PageHero;
