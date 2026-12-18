import { CheckCircle2 } from "lucide-react";
import Section from "./Section";
import { profile } from "@/data/content";

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 md:grid-cols-5">
        <div className="space-y-4 text-muted md:col-span-3">
          {profile.summary.map((p) => <p key={p}>{p}</p>)}
        </div>
        <ul className="glass space-y-4 rounded-2xl p-6 md:col-span-2">
          {profile.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3 text-sm">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" /> {h}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
