import { Bot, Search, Server, Users } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { about } from "../data/portfolio.js";

const icons = [Bot, Search, Server, Users];
const spans = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3"];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="About"
          title={about.title}
          description={about.summary}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {about.pillars.map((pillar, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal
                key={pillar.title}
                delay={index * 0.08}
                className={spans[index % spans.length]}
              >
                <article className="card card-hover h-full p-7">
                  <Icon className="mb-10 text-steel" size={24} aria-hidden="true" />
                  <h3 className="text-xl font-medium">{pillar.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{pillar.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
