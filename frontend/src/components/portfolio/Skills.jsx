import React from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { skills } from "@/data/portfolio";

const Skills = () => {
  const categories = Object.keys(skills);

  return (
    <section
      id="skills"
      data-testid="skills-section"
      className="relative py-24 md:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 grid-bg opacity-30"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-14 max-w-3xl">
          <p className="mono-eyebrow mb-3">// 03 · Tech stack</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
            The tools I reach for{" "}
            <span className="text-gradient-blue">daily</span>
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            Backend, cloud-native infrastructure, and the new wave of AI
            engineering primitives — explored hands-on, in production.
          </p>
        </div>

        <Tabs defaultValue={categories[0]} className="w-full">
          <TabsList
            data-testid="skills-tabs-list"
            className="flex h-auto w-full flex-wrap justify-start gap-2 bg-transparent p-0"
          >
            {categories.map((c) => (
              <TabsTrigger
                key={c}
                value={c}
                data-testid={`skills-tab-${c.replace(/[^a-z0-9]/gi, "-").toLowerCase()}`}
                className="rounded-full border border-slate-800 bg-slate-900/40 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400 backdrop-blur transition-colors data-[state=active]:border-blue-500/60 data-[state=active]:bg-blue-500/10 data-[state=active]:text-sky-200"
              >
                {c}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((c) => (
            <TabsContent key={c} value={c} className="mt-10">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
              >
                {skills[c].map((s) => (
                  <div
                    key={s}
                    data-testid={`skill-chip-${s.replace(/[^a-z0-9]/gi, "-").toLowerCase()}`}
                    className="card-glow rounded-xl border border-slate-800 bg-slate-900/40 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.7)]" />
                      <span className="font-display text-sm font-medium text-slate-100">
                        {s}
                      </span>
                    </div>
                  </div>
                ))}
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default Skills;
