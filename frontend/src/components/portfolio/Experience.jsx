import React from "react";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/data/portfolio";

const Experience = () => {
  return (
    <section
      id="experience"
      data-testid="experience-section"
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-14 max-w-3xl">
          <p className="mono-eyebrow mb-3">// 04 · Experience</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
            Where I&apos;ve{" "}
            <span className="text-gradient-blue">shipped</span>
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            Production systems at telecom scale, plus deliberate exploration of
            applied AI engineering on the side.
          </p>
        </div>

        <div className="relative">
          <div
            className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/60 via-slate-800 to-transparent md:left-1/2"
            aria-hidden="true"
          />

          <div className="space-y-12">
            {experience.map((e, i) => (
              <motion.div
                key={e.company + e.role}
                data-testid={`experience-item-${i}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`relative flex flex-col gap-6 md:flex-row md:items-start ${
                  i % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="hidden md:block md:w-1/2" />

                <div className="absolute left-3 top-3 z-10 -translate-x-1/2 md:left-1/2">
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-blue-500 shadow-[0_0_14px_rgba(59,130,246,0.9)]" />
                  </span>
                </div>

                <div className="relative ml-8 flex-1 md:ml-0 md:w-1/2 md:px-8">
                  <div className="card-glow rounded-2xl border border-slate-800 bg-slate-900/50 p-6 md:p-7">
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-sky-300/90">
                      <Briefcase size={12} />
                      {e.period}
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold text-slate-50 sm:text-2xl">
                      {e.role}
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      <span className="text-sky-300">{e.company}</span>
                      <span className="text-slate-500"> · {e.location}</span>
                    </p>

                    <ul className="mt-5 space-y-2 text-sm text-slate-400 sm:text-base leading-relaxed">
                      {e.bullets.map((b, idx) => (
                        <li key={idx} className="flex gap-3">
                          <span className="mt-2 inline-block h-1 w-1 flex-shrink-0 rounded-full bg-blue-400" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {e.stack.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-slate-700/80 bg-slate-950/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
