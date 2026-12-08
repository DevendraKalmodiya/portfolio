import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { leadership } from "../data/portfolio.js";

export default function Leadership() {
  return (
    <section id="leadership" className="section relative border-y border-line bg-surface">
      <div className="container-x">
        <SectionHeading
          eyebrow={`Leadership · ${leadership.organization}`}
          title={leadership.role}
          description="Leading people and international partnerships alongside engineering."
        />

        <Reveal>
          <dl className="grid border-y border-line sm:grid-cols-3">
            {leadership.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col border-line py-8 not-last:border-b sm:px-8 sm:not-last:border-r sm:not-last:border-b-0"
              >
                <dt className="order-2 mt-2 text-sm text-muted">{stat.label}</dt>
                <dd className="text-gradient font-serif text-7xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
          {leadership.areas.map((area, index) => (
            <Reveal key={area.title} delay={(index % 2) * 0.1}>
              <article className="flex gap-5">
                <span className="font-serif text-2xl text-violet" aria-hidden="true">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-medium">{area.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{area.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
