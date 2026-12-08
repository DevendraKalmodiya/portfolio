import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import HeroVisual from "../components/HeroVisual.jsx";
import SocialLinks from "../components/SocialLinks.jsx";
import { profile } from "../data/portfolio.js";

export default function Hero() {
  const [firstName, ...rest] = profile.name.split(" ");

  return (
    <section id="top" className="relative flex min-h-svh items-center pt-32 pb-20">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div className="ambient top-10 -left-40 size-96 bg-steel" aria-hidden="true" />
      <div className="ambient -right-40 bottom-10 size-96 bg-violet" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow mb-6 leading-relaxed">{profile.headline}</p>
          <h1 className="text-5xl leading-[1.05] font-semibold tracking-tight sm:text-7xl">
            {firstName}
            <br />
            <span className="text-gradient font-serif font-normal italic">
              {rest.join(" ")}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {profile.intro}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href={profile.resume}
              download="Devendra_Kalmodiya_Resume.pdf"
              className="btn btn-ghost"
            >
              <Download size={16} aria-hidden="true" /> Download Resume
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact Me
            </a>
          </div>

          <SocialLinks className="mt-8" />
        </motion.div>

        <HeroVisual />
      </div>
    </section>
  );
}
