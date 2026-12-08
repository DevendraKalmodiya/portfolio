import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ProjectCaseStudy from "../components/ProjectCaseStudy.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { projects } from "../data/portfolio.js";

const filters = ["All", ...new Set(projects.flatMap((project) => project.categories))];

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const visible =
    filter === "All"
      ? projects
      : projects.filter((project) => project.categories.includes(filter));

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Intelligent software, built end to end."
          description="Case studies in LLM agents and semantic retrieval."
        />

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
              className={`min-h-11 rounded-full border px-4 text-sm transition ${
                filter === name
                  ? "border-transparent bg-text text-ink"
                  : "border-line text-muted hover:text-text"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="relative space-y-6">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, index) => (
              <motion.div
                key={project.id}
                layout="position"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <ProjectCaseStudy project={project} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
