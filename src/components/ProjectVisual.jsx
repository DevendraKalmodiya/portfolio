const flows = {
  agent: {
    title: "jobhunt.flow",
    nodes: ["Discover", "Evaluate", "Fill form", "Submit"],
    note: "LLM fallback: Groq · OpenRouter · Ollama",
  },
  retrieval: {
    title: "placeaura.match",
    nodes: ["Resume", "Embedding", "pgvector", "Job matches"],
    note: "Gemini embeddings · 3072 dimensions",
  },
};

export default function ProjectVisual({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`Screenshot of ${project.name}`}
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full rounded-2xl border border-line object-cover"
      />
    );
  }

  const flow = flows[project.visual] ?? {
    title: project.name,
    nodes: project.stack.slice(0, 4),
    note: project.subtitle,
  };

  return (
    <div
      role="img"
      aria-label={`${project.name} workflow: ${flow.nodes.join(", ")}`}
      className="relative overflow-hidden rounded-2xl border border-line bg-ink p-6"
    >
      <div className="ambient -top-20 -right-20 size-60 bg-violet" />
      <p className="relative mb-6 font-mono text-xs text-muted">{flow.title}</p>

      <ol className="relative">
        {flow.nodes.map((node, index) => (
          <li key={node}>
            <div className="flex items-center justify-between rounded-xl border border-line bg-surface/80 px-4 py-3">
              <span className="text-sm">{node}</span>
              <span className="font-mono text-xs text-steel">0{index + 1}</span>
            </div>
            {index < flow.nodes.length - 1 && (
              <div className="ml-6 h-5 w-px bg-gradient-to-b from-steel to-violet" />
            )}
          </li>
        ))}
      </ol>

      <p className="relative mt-6 font-mono text-xs text-muted">{flow.note}</p>
    </div>
  );
}
