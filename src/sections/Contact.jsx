import { useEffect, useState } from "react";
import { Check, Copy, Send } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import SocialLinks from "../components/SocialLinks.jsx";
import { profile } from "../data/portfolio.js";

export default function Contact() {
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <Reveal>
          <div className="card relative overflow-hidden px-6 py-16 text-center sm:px-12">
            <div className="ambient -top-40 left-1/4 size-96 bg-violet" aria-hidden="true" />
            <div className="relative">
              <p className="eyebrow mb-4">Contact</p>
              <h2 className="font-serif text-5xl sm:text-6xl">
                Let's build something <span className="text-gradient italic">intelligent.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-muted">
                Have a role, a project or a question? Send me an email.
              </p>
              <p className="mt-6 font-mono text-sm break-all">{profile.email}</p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent("Hello Devendra")}`}
                  className="btn btn-primary"
                >
                  <Send size={16} aria-hidden="true" /> Email Me
                </a>
                <button type="button" onClick={copyEmail} className="btn btn-ghost">
                  {status === "copied" ? (
                    <Check size={16} aria-hidden="true" />
                  ) : (
                    <Copy size={16} aria-hidden="true" />
                  )}
                  {status === "copied" ? "Copied" : "Copy Email"}
                </button>
              </div>

              <p role="status" className="mt-3 min-h-5 text-sm text-muted">
                {status === "copied" && "Email address copied."}
                {status === "failed" && "Couldn't copy. Please select the address above."}
              </p>

              <SocialLinks className="mt-5 justify-center" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
