import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { articles } from "@/data/portfolio";

const fmt = (iso) =>
  new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });

const Blog = () => {
  return (
    <section
      id="blog"
      data-testid="blog-section"
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mono-eyebrow mb-3">// 06 · Writing</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
              Notes from the{" "}
              <span className="text-gradient-blue">terminal</span>
            </h2>
            <p className="mt-4 text-base text-slate-400 sm:text-lg">
              Long-form deep dives on distributed systems, the cloud, and AI
              engineering — written while building, not after.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40">
          {articles.map((a, i) => (
            <motion.a
              key={a.title}
              href={a.href}
              data-testid={`blog-row-${i}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className={`group grid grid-cols-12 items-center gap-4 px-5 py-5 transition-colors hover:bg-slate-800/30 sm:px-7 ${
                i !== articles.length - 1 ? "border-b border-slate-800" : ""
              }`}
            >
              <div className="col-span-12 sm:col-span-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  {fmt(a.date)}
                </span>
              </div>

              <div className="col-span-10 sm:col-span-7">
                <h3 className="font-display text-base font-semibold leading-snug text-slate-100 transition-colors group-hover:text-sky-200 sm:text-lg">
                  {a.title}
                </h3>
              </div>

              <div className="col-span-2 hidden items-center justify-end gap-3 sm:flex sm:col-span-3">
                <span className="rounded-full border border-slate-700/80 bg-slate-950/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-sky-300/90">
                  {a.tag}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  <Clock size={11} />
                  {a.readMins}m
                </span>
                <ArrowUpRight
                  size={16}
                  className="text-slate-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300"
                />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
