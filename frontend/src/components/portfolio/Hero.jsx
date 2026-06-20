import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import NetworkBackground from "./NetworkBackground";

const Hero = () => {
  const goTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="relative isolate flex min-h-[100vh] items-center overflow-hidden pt-24"
    >
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
      <NetworkBackground density={42} className="opacity-70" />
      <div
        className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#020817] to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-3 py-1.5 backdrop-blur">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
            <span className="mono-eyebrow text-[10px] text-emerald-300/90">
              Open to staff & senior backend roles
            </span>
          </div>

          <p className="mono-eyebrow mb-4">
            // {profile.role} — Java · Cloud · AI
          </p>

          <h1 className="font-display text-4xl font-black leading-[1.05] tracking-tight text-slate-50 sm:text-5xl lg:text-7xl">
            <span className="block">{profile.name.split(" ").slice(0, 2).join(" ")}</span>
            <span className="block text-gradient-blue">
              {profile.name.split(" ").slice(2).join(" ")}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base text-slate-300 sm:text-lg lg:text-xl leading-relaxed">
            {profile.tagline}
          </p>

          <div className="mt-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
            <MapPin size={14} className="text-sky-400" />
            {profile.location}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button
              data-testid="hero-contact-btn"
              onClick={() => goTo("contact")}
              className="group rounded-full bg-blue-500 px-6 py-6 font-mono text-xs uppercase tracking-[0.2em] text-white shadow-[0_0_30px_-8px_rgba(59,130,246,0.7)] hover:bg-blue-400"
            >
              Start a conversation
              <ArrowRight
                size={16}
                className="ml-2 transition-transform group-hover:translate-x-1"
              />
            </Button>

            <Button
              data-testid="hero-resume-btn"
              variant="outline"
              onClick={() => window.open(profile.resumeUrl, "_blank")}
              className="rounded-full border-slate-700 bg-slate-900/50 px-6 py-6 font-mono text-xs uppercase tracking-[0.2em] text-slate-200 hover:bg-slate-800 hover:text-white"
            >
              <Download size={16} className="mr-2" />
              Download résumé
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { k: "3+", v: "Years shipping" },
              { k: "10M+", v: "Events / day handled" },
              { k: "4", v: "Featured projects" },
              { k: "1", v: "IEEE publication" },
            ].map((s) => (
              <div
                key={s.v}
                className="rounded-xl border border-slate-800 bg-slate-900/40 p-4 backdrop-blur-sm"
              >
                <div className="font-display text-2xl font-bold text-slate-50 sm:text-3xl">
                  {s.k}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
