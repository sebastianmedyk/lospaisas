import Reveal from "./Reveal";

/**
 * Section headline. tone "dia" ("Taller de Día" sketch): big flat uppercase, white, no kicker label.
 * tone "dark": previous look (label + accent rule) for pages outside the sketch.
 */
export default function SectionHeading({
  id,
  label,
  title,
  children,
  as: Tag = "h2",
  tone = "dark",
}: {
  id?: string;
  label?: string;
  title: string;
  children?: React.ReactNode;
  as?: "h2" | "h3";
  tone?: "dark" | "dia";
}) {
  if (tone === "dia") {
    return (
      <Reveal>
        <Tag id={id} className="h2-dia text-white">
          {title}
        </Tag>
        {children}
      </Reveal>
    );
  }
  return (
    <Reveal>
      {label ? <p className="section-label mb-3">{label}</p> : null}
      <Tag
        id={id}
        className="headline text-4xl font-bold leading-[0.92] tracking-tight text-white sm:text-5xl lg:text-6xl"
      >
        {title}
      </Tag>
      <span className="accent-rule accent-rule-lg" aria-hidden />
      {children}
    </Reveal>
  );
}
