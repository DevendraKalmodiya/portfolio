import Reveal from "./Reveal.jsx";

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="font-serif text-4xl leading-tight sm:text-5xl">{title}</h2>
      {description && (
        <p className="mt-4 leading-relaxed text-muted">{description}</p>
      )}
    </Reveal>
  );
}
