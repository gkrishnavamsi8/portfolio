import React from "react";
import { motion } from "framer-motion";
import { Cpu, Cloud, Sparkles } from "lucide-react";
import { profile } from "@/data/portfolio";

const pillars = [
  {
    icon: Cpu,
    title: "Backend Systems",
    body:
      "Java 17 + Spring Boot microservices, event-driven with Kafka, designed around saga, outbox, and idempotency patterns.",
  },
  {
    icon: Cloud,
    title: "Cloud-Native Delivery",
    body:
      "AWS, Kubernetes, OpenShift, Helm, Terraform — production rollouts with full observability and blue/green safety.",
  },
  {
    icon: Sparkles,
    title: "Applied AI Engineering",
    body:
      "Spring AI, RAG pipelines, and MCP servers exposing internal tooling to agents, safely and auditably.",
  },
];

const About = () => {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mono-eyebrow mb-3">// 01 · About</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
              Engineering the{" "}
              <span className="text-gradient-blue">backbone</span> beneath the
              product.
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <p className="text-base text-slate-300 sm:text-lg leading-relaxed">
              {profile.summary}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  data-testid={`about-pillar-${i}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="card-glow rounded-2xl border border-slate-800 bg-slate-900/40 p-5"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-950/80 text-sky-300">
                    <p.icon size={18} />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-slate-100">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                    {p.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
