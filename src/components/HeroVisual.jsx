import { motion, useReducedMotion } from "motion/react";

const steps = [
  { label: "Input", detail: "resume · job · form" },
  { label: "Embed", detail: "vector representation" },
  { label: "Reason", detail: "LLM + fallback" },
  { label: "Act", detail: "structured output" },
];

export default function HeroVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="card glass overflow-hidden p-5 sm:p-7"
      role="img"
      aria-label="Illustration of an AI pipeline: input, embedding, reasoning and action"
    >
      <div className="mb-6 flex items-center justify-between font-mono text-xs text-muted">
        <span>agent.pipeline</span>
        <span className="flex gap-1.5">
          <i className="size-2 rounded-full bg-white/15" />
          <i className="size-2 rounded-full bg-white/15" />
          <i className="size-2 rounded-full bg-steel" />
        </span>
      </div>

      <div className="space-y-3">
        {steps.map((step, index) => (
          <motion.div
            key={step.label}
            className="relative flex items-center gap-4 overflow-hidden rounded-xl border border-line bg-ink/60 p-4"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.15 }}
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-violet/30 font-mono text-xs text-violet">
              {index + 1}
            </span>
            <div>
              <p className="text-sm font-medium">{step.label}</p>
              <p className="font-mono text-xs text-muted">{step.detail}</p>
            </div>
            {!reduceMotion && (
              <motion.span
                className="absolute bottom-0 left-0 h-px w-1/3 bg-gradient-to-r from-transparent via-steel to-transparent"
                animate={{ x: ["-100%", "320%"] }}
                transition={{
                  duration: 2.4,
                  delay: index * 0.6,
                  repeat: Infinity,
                  repeatDelay: 1.2,
                  ease: "linear",
                }}
              />
            )}
          </motion.div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-12 gap-2">
        {Array.from({ length: 36 }, (_, index) => (
          <motion.span
            key={index}
            className="aspect-square rounded-sm bg-steel"
            initial={{ opacity: 0.12 }}
            animate={reduceMotion ? undefined : { opacity: [0.12, 0.65, 0.12] }}
            transition={{ duration: 3, delay: (index % 9) * 0.25, repeat: Infinity }}
          />
        ))}
      </div>
    </div>
  );
}
