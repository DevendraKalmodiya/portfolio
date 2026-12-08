import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { experience } from "../data/portfolio.js";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Where I've built."
        />

        <ol className="relative space-y-8 border-l border-line pl-6 sm:pl-10">
          {experience.map((job) => (
            <li key={job.company} className="relative">
              <span
                className="absolute top-8 -left-[1.9rem] size-3 rounded-full bg-gradient-to-br from-steel to-violet ring-4 ring-ink sm:-left-[2.9rem]"
                aria-hidden="true"
              />
              <Reveal>
                <article className="card card-hover grid gap-5 p-6 sm:p-8 lg:grid-cols-[1fr_2fr]">
                  <header>
                    <h3 className="text-xl font-medium">{job.role}</h3>
                    <p className="mt-2 text-steel">{job.company}</p>
                  </header>
                  <ul className="list-disc space-y-3 pl-5 leading-relaxed text-muted">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
