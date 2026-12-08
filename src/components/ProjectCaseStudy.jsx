import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, ExternalLink, Github } from "lucide-react";
import ProjectVisual from "./ProjectVisual.jsx";

function ProjectLink({ href, label, Icon }) {
  if (!href?.startsWith("http")) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/20 px-4 py-2 text-sm text-muted">
        <Icon size={15} aria-hidden="true" /> {label}: link to be added
      </span>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
      <Icon size={15} aria-hidden="true" /> {label}
    </a>
  );
}

export default function ProjectCaseStudy({ project, index }) {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();
  const reversed = index % 2 === 1;

  return (
    <article className="card card-hover grid gap-8 p-5 sm:p-8 lg:grid-cols-2">
      <div className={reversed ? "lg:order-2" : ""}>
        <ProjectVisual project={project} />
      </div>

      <div>
        <p className="eyebrow mb-3">{project.categories.join(" / ")}</p>
        <h3 className="font-serif text-4xl">{project.name}</h3>
        <p className="mt-1 text-muted">{project.subtitle}</p>
        <p className="mt-5 leading-relaxed">{project.overview}</p>

        <div className="mt-5 border-l-2 border-violet/60 pl-4">
          <h4 className="text-sm font-medium">The problem</h4>
          <p className="mt-1 text-sm leading-relaxed text-muted">{project.problem}</p>
        </div>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
          {project.stack.map((item) => (
            <li key={item} className="tag">
              {item}
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-steel"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? "Hide technical details" : "Read technical details"}
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={`transition-transform ${expanded ? "rotate-180" : ""}`}
          />
        </button>

        <div id={panelId}>
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <h4 className="mt-4 text-sm font-medium">Implementation</h4>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                  {project.implementation.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <h4 className="mt-5 text-sm font-medium">Key features</h4>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                  {project.features.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <ProjectLink href={project.links.github} label="GitHub" Icon={Github} />
          <ProjectLink href={project.links.demo} label="Live demo" Icon={ExternalLink} />
        </div>
      </div>
    </article>
  );
}
