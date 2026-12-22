"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { navLinks, profile } from "@/data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);

  // Transparent at the top of the page, solid-ish once the user scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on Escape and lock page scroll while the menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Highlight the section that is currently in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    navLinks.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const goTo = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }), 80);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled ? "bg-bg/80 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5" aria-label="Main">
          <a href="#home" className="font-display text-lg font-semibold">
            Yusuf<span className="grad-text">.sql</span>
          </a>
          <button
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="side-menu"
            aria-label="Open menu"
            className="group flex h-10 w-12 flex-col items-end justify-center gap-2 rounded-lg px-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            <span className="block h-0.5 w-8 bg-current transition-all" />
            <span className="block h-0.5 w-8 bg-current transition-all group-hover:w-5" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              key="panel"
              id="side-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="fixed inset-y-0 right-0 z-[70] flex w-full flex-col overflow-y-auto bg-[#0b0f1d] px-8 py-6 text-slate-100 sm:w-[46%] sm:min-w-[380px]"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex justify-end">
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="rounded-full border border-white/20 p-3 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ul className="my-auto space-y-1 py-8">
                {navLinks.map((l, i) => {
                  const isActive = active === l.href;
                  return (
                    <motion.li
                      key={l.href}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.07 }}
                    >
                      <a href={l.href} onClick={(e) => goTo(e, l.href)} className="group flex items-center gap-5 py-2">
                        <span className="w-6 text-xs text-slate-500">{String(i + 1).padStart(2, "0")}</span>
                        <span
                          className={`font-display text-2xl font-medium transition md:text-3xl ${
                            isActive ? "grad-text" : "text-white group-hover:text-cyan-300"
                          }`}
                        >
                          {l.label}
                        </span>
                        <ArrowUpRight
                          className={`ml-auto h-4 w-4 transition ${isActive ? "text-cyan-400" : "text-slate-500 group-hover:text-cyan-300"}`}
                        />
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="flex flex-wrap gap-3 border-t border-white/10 pt-6">
                <ThemeToggle />
                <a href={profile.resume} download className="btn-primary">
                  <Download className="h-4 w-4" /> Download Resume
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}