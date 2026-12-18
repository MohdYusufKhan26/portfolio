"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Award, ChevronDown, Container, ScanLine, Smartphone, type LucideIcon } from "lucide-react";
import Section from "./Section";
import { projects } from "@/data/content";

const icons: Record<string, LucideIcon> = { Container, ScanLine, Award, Smartphone };

export default function Projects() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <Section id="projects" title="Featured projects" subtitle="Enterprise systems for Indian Oil and Balmer Lawrie.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, idx) => {
          const Icon = icons[p.icon];
          const isOpen = open === p.name;
          return (
            <article
              key={p.name}
              className={`glass flex flex-col rounded-3xl p-7 transition hover:border-violet-500/50 ${idx === 0 ? "md:col-span-2" : ""}`}
            >
              <div className="flex items-start gap-4">
                <span className="rounded-xl bg-gradient-to-br from-blue-600/20 to-violet-600/20 p-3">
                  <Icon className="h-6 w-6 text-cyan-400" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                  <p className="text-sm text-blue-400">{p.client}</p>
                </div>
              </div>
              <p className="mt-5 text-sm text-muted">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">{t}</span>
                ))}
              </div>
              {isOpen && (
                <motion.ul
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-5 list-disc space-y-2 overflow-hidden pl-5 text-sm text-muted"
                >
                  {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                </motion.ul>
              )}
              <button
                onClick={() => setOpen(isOpen ? null : p.name)}
                aria-expanded={isOpen}
                className="mt-6 inline-flex items-center gap-1 self-start text-sm font-medium text-blue-400 hover:text-blue-300"
              >
                {isOpen ? "Hide contributions" : "View contributions"}
                <ChevronDown className={`h-4 w-4 transition ${isOpen ? "rotate-180" : ""}`} />
              </button>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
