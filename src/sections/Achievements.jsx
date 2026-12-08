import { Award, BadgeCheck } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { achievements, certifications, participation } from "../data/portfolio.js";

function ListCard({ title, items }) {
  return (
    <article className="card h-full p-7">
      <h3 className="mb-5 flex items-center gap-3 text-lg font-medium">
        <Award size={20} className="text-violet" aria-hidden="true" />
        {title}
      </h3>
      <ul className="divide-y divide-line text-muted">
        {items.map((item) => (
          <li key={item} className="py-3">
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Achievements & Certifications"
          title="Learning beyond the classroom."
        />

        <h3 className="mb-5 text-lg font-medium">Certifications & badges</h3>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((item) => (
            <li key={item.title} className="card card-hover flex gap-4 p-5">
              <BadgeCheck size={20} className="shrink-0 text-steel" aria-hidden="true" />
              <div>
                <p className="font-mono text-xs text-muted">{item.issuer}</p>
                <p className="mt-1 text-sm font-medium">{item.title}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Reveal>
            <ListCard title="Participation" items={participation} />
          </Reveal>
          <Reveal delay={0.1}>
            <ListCard title="Achievements & activities" items={achievements} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
