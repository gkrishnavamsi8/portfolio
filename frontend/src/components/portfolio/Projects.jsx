import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { projects } from "@/data/portfolio";

const Projects = () => {
  return (
    <section
      id="projects"
      data-testid="projects-section"
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mono-eyebrow mb-3">// 02 · Selected work</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
              Projects that move{" "}
              <span className="text-gradient-blue">real systems</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base text-slate-400 sm:text-lg">
              A small set of representative platforms — distributed,
              event-driven, and increasingly AI-native.
            </p>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-slate-800 bg-slate-900/40 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-slate-400 md:inline-flex">
            <Sparkles size={14} className="text-sky-400" />
            {projects.length} featured
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
          {projects.map((p, i) => (
            <motion.article
              key={p.id}
              data-testid={`project-card-${p.id}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`group card-glow relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 p-6 md:p-8 ${
                p.size === "lg" ? "md:col-span-4" : "md:col-span-2"
              }`}
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${p.accent} opacity-50 transition-opacity duration-500 group-hover:opacity-90`}
              />
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl transition-opacity duration-500 group-hover:bg-blue-500/20" />

              <div className="relative flex h-full flex-col">
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-sky-300/90">
                    {String(i + 1).padStart(2, "0")} / Project
                  </span>
                  <ArrowUpRight
                    size={20}
                    className="text-slate-500 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-sky-300"
                  />
                </div>

                <h3 className="font-display text-xl font-semibold text-slate-50 sm:text-2xl lg:text-[1.7rem] leading-tight">
                  {p.title}
                </h3>

                <p className="mt-4 flex-1 text-sm text-slate-400 sm:text-base leading-relaxed">
                  {p.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-slate-700/80 bg-slate-950/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
