import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

const Footer = () => {
  return (
    <footer
      data-testid="site-footer"
      className="relative border-t border-slate-800/80 bg-slate-950/80 backdrop-blur"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2 font-mono text-sm tracking-wider text-slate-200">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_14px_rgba(56,189,248,0.8)]" />
              <span className="text-gradient-blue font-display font-bold">
                kvg<span className="text-slate-500">.dev</span>
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm text-slate-500">
              © {new Date().getFullYear()} {profile.name}. Crafted with Java
              instincts and a dark color palette.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              data-testid="footer-email-link"
              href={`mailto:${profile.email}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/60 text-slate-300 transition-colors hover:border-blue-500/50 hover:text-sky-200"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
            <a
              data-testid="footer-github-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/60 text-slate-300 transition-colors hover:border-blue-500/50 hover:text-sky-200"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              data-testid="footer-linkedin-link"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/60 text-slate-300 transition-colors hover:border-blue-500/50 hover:text-sky-200"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
