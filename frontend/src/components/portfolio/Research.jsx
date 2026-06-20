import React from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, ExternalLink, ScrollText } from "lucide-react";
import { research } from "@/data/portfolio";

const iconFor = (type) => {
  if (type === "Publication") return ScrollText;
  if (type === "Certification") return Award;
  return BookOpen;
};

const Research = () => {
  return (
    <section
      id="research"
      data-testid="research-section"
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mono-eyebrow mb-3">// 05 · Research & credentials</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
              Peer-reviewed work &{" "}
              <span className="text-gradient-blue">certifications</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400 sm:text-base">
            Continuous learning, validated externally. Published research and
            industry certifications keep the fundamentals sharp.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {research.map((r, i) => {
            const Icon = iconFor(r.type);
            return (
              <motion.a
                key={r.title}
                href={r.href}
                data-testid={`research-card-${i}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group card-glow relative flex flex-col rounded-2xl border border-slate-800 bg-slate-900/50 p-6 md:p-7"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-950/80 text-sky-300">
                    <Icon size={18} />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    {r.type}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold leading-tight text-slate-50">
                  {r.title}
                </h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-sky-300/80">
                  {r.org}
                </p>
                <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                  {r.description}
                </p>

                <div className="mt-6 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 transition-colors group-hover:text-sky-300">
                  View
                  <ExternalLink
                    size={12}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Research;
