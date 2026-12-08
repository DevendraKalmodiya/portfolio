import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { education } from "../data/portfolio.js";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Education" title="Academic foundation." />

        <ol className="border-t border-line">
          {education.map((item) => (
            <li key={item.qualification} className="border-b border-line">
              <Reveal className="grid gap-3 py-8 md:grid-cols-[10rem_1fr_auto] md:items-center">
                <p className="font-mono text-sm text-steel">{item.period}</p>
                <div>
                  <h3 className="text-lg font-medium">{item.qualification}</h3>
                  <p className="mt-1 text-muted">{item.institution}</p>
                </div>
                <p className="tag justify-self-start">{item.score}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
