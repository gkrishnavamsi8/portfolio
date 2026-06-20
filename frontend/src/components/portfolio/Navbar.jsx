import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      data-testid="site-navbar"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-strong" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
        <button
          onClick={() => handleNav("hero")}
          data-testid="navbar-logo"
          className="group flex items-center gap-2 font-mono text-sm tracking-wider text-slate-200"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_14px_rgba(56,189,248,0.8)] animate-pulse-glow" />
          <span className="text-gradient-blue font-display text-base font-bold">
            kvg<span className="text-slate-500">.dev</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <button
              key={l.id}
              data-testid={`nav-link-${l.id}`}
              onClick={() => handleNav(l.id)}
              className="rounded-full px-3 py-2 font-mono text-xs uppercase tracking-[0.18em] text-slate-400 transition-colors hover:bg-slate-800/60 hover:text-slate-100"
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            data-testid="navbar-resume-btn"
            onClick={() => window.open(profile.resumeUrl, "_blank")}
            className="rounded-full bg-blue-500 px-5 font-mono text-xs uppercase tracking-[0.18em] text-white hover:bg-blue-400"
          >
            Resume
          </Button>
        </div>

        <button
          data-testid="navbar-mobile-toggle"
          className="rounded-full border border-slate-700 p-2 text-slate-200 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden">
          <div className="mx-4 mb-4 rounded-2xl border border-slate-800 bg-slate-950/90 p-4 backdrop-blur-xl">
            <div className="flex flex-col">
              {navLinks.map((l) => (
                <button
                  key={l.id}
                  data-testid={`nav-link-mobile-${l.id}`}
                  onClick={() => handleNav(l.id)}
                  className="rounded-lg px-3 py-3 text-left font-mono text-xs uppercase tracking-[0.18em] text-slate-300 hover:bg-slate-800/60"
                >
                  {l.label}
                </button>
              ))}
              <Button
                data-testid="navbar-resume-btn-mobile"
                onClick={() => window.open(profile.resumeUrl, "_blank")}
                className="mt-3 w-full rounded-full bg-blue-500 font-mono text-xs uppercase tracking-[0.18em] text-white hover:bg-blue-400"
              >
                Resume
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
