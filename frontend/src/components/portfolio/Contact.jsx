import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Github, Linkedin, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { profile } from "@/data/portfolio";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [loading, setLoading] = useState(false);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in name, email, and message.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, {
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim() || null,
        message: form.message.trim(),
      });
      toast.success("Message sent. I'll get back to you soon.");
      setForm({ name: "", email: "", company: "", message: "" });
    } catch (err) {
      const detail =
        err?.response?.data?.detail ||
        "Something went wrong sending your message. Please try again.";
      toast.error(typeof detail === "string" ? detail : "Failed to send.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative py-24 md:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 grid-bg opacity-30"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <p className="mono-eyebrow mb-3">// 07 · Get in touch</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
              Let&apos;s build the{" "}
              <span className="text-gradient-blue">next system</span>.
            </h2>
            <p className="mt-5 text-base text-slate-400 sm:text-lg leading-relaxed">
              Open to senior / staff backend roles, AI-engineering consulting,
              and collaborations on distributed-systems problems.
            </p>

            <div className="mt-10 space-y-3">
              <a
                href={`mailto:${profile.email}`}
                data-testid="contact-email-link"
                className="group flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/40 p-4 transition-colors hover:border-blue-500/50"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-950 text-sky-300">
                  <Mail size={16} />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    Email
                  </div>
                  <div className="font-display text-sm font-medium text-slate-100 group-hover:text-sky-200">
                    {profile.email}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-950 text-sky-300">
                  <MapPin size={16} />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                    Location
                  </div>
                  <div className="font-display text-sm font-medium text-slate-100">
                    {profile.location}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <a
                  data-testid="contact-github-link"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/40 text-slate-300 transition-colors hover:border-blue-500/50 hover:text-sky-200"
                >
                  <Github size={16} />
                </a>
                <a
                  data-testid="contact-linkedin-link"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/40 text-slate-300 transition-colors hover:border-blue-500/50 hover:text-sky-200"
                >
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.form
            data-testid="contact-form"
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="card-glow lg:col-span-3 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 md:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="name" className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  required
                  placeholder="Jane Doe"
                  data-testid="contact-input-name"
                  className="mt-2 border-slate-800 bg-slate-950/60 text-slate-100 placeholder:text-slate-600 focus-visible:ring-blue-500"
                />
              </div>
              <div>
                <Label htmlFor="email" className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  required
                  placeholder="jane@company.com"
                  data-testid="contact-input-email"
                  className="mt-2 border-slate-800 bg-slate-950/60 text-slate-100 placeholder:text-slate-600 focus-visible:ring-blue-500"
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="company" className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Company (optional)
                </Label>
                <Input
                  id="company"
                  name="company"
                  value={form.company}
                  onChange={onChange}
                  placeholder="Acme Inc."
                  data-testid="contact-input-company"
                  className="mt-2 border-slate-800 bg-slate-950/60 text-slate-100 placeholder:text-slate-600 focus-visible:ring-blue-500"
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="message" className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  required
                  rows={6}
                  placeholder="Tell me about the system you're building..."
                  data-testid="contact-input-message"
                  className="mt-2 border-slate-800 bg-slate-950/60 text-slate-100 placeholder:text-slate-600 focus-visible:ring-blue-500"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                Replies usually within 24h
              </p>
              <Button
                type="submit"
                disabled={loading}
                data-testid="contact-submit-button"
                className="group rounded-full bg-blue-500 px-6 py-5 font-mono text-xs uppercase tracking-[0.2em] text-white shadow-[0_0_28px_-8px_rgba(59,130,246,0.7)] hover:bg-blue-400 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="mr-2 animate-spin" />
                    Sending
                  </>
                ) : (
                  <>
                    Send message
                    <Send
                      size={14}
                      className="ml-2 transition-transform group-hover:translate-x-0.5"
                    />
                  </>
                )}
              </Button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
