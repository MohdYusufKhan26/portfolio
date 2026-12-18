import { Braces, Database, Gauge, Terminal, Wrench, type LucideIcon } from "lucide-react";
import Section from "./Section";
import { skills } from "@/data/content";

const icons: Record<string, LucideIcon> = { Database, Terminal, Braces, Gauge, Wrench };

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills" subtitle="Grouped by what I use them for.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => {
          const Icon = icons[s.icon];
          return (
            <div key={s.group} className="glass rounded-2xl p-6 transition hover:border-blue-500/50">
              <div className="mb-4 flex items-center gap-3">
                <span className="rounded-lg bg-blue-500/10 p-2"><Icon className="h-5 w-5 text-blue-400" /></span>
                <h3 className="font-display font-semibold">{s.group}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <li key={i} className="rounded-full border border-line px-3 py-1 text-xs text-muted">{i}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
