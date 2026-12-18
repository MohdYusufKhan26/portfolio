"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Section from "./Section";
import { experience } from "@/data/content";

export default function Experience() {
  const [open, setOpen] = useState(0);
  return (
    <Section id="experience" title="Professional experience">
      <ol className="relative ml-3 border-l border-line">
        {experience.map((e, idx) => {
          const isOpen = open === idx;
          return (
            <li key={e.company} className="mb-10 ml-8">
              <span className="absolute -left-[7px] mt-2 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 ring-4 ring-bg" />
              <button
                onClick={() => setOpen(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-4 text-left"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold">{e.role}</h3>
                  <p className="text-blue-400">{e.company}</p>
                  <p className="mt-1 text-sm text-muted">{e.period}</p>
                </div>
                <ChevronDown className={`mt-2 h-5 w-5 shrink-0 text-muted transition ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && (
                <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
                  <ul className="list-disc space-y-2 pl-5 text-sm text-muted">
                    {e.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {e.tech.map((t) => (
                      <span key={t} className="rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-400">{t}</span>
                    ))}
                  </div>
                </motion.div>
              )}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
