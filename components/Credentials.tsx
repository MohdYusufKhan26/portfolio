import { BadgeCheck, GraduationCap } from "lucide-react";
import Section from "./Section";
import { certifications, education } from "@/data/content";

export default function Credentials() {
  return (
    <Section id="credentials" title="Certifications & education">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          {certifications.map((c) => (
            <div key={c.name} className="glass flex items-start gap-4 rounded-2xl p-5">
              <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
              <div>
                <h3 className="text-sm font-medium">{c.name}</h3>
                <p className="text-xs text-muted">{c.issuer}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="glass rounded-2xl p-6">
          <GraduationCap className="h-6 w-6 text-violet-400" />
          <h3 className="mt-4 font-display text-lg font-semibold">{education.degree}</h3>
          <dl className="mt-4 space-y-2 text-sm">
            {[
              ["University", education.university],
              ["College", education.college],
              ["Graduation year", education.year],
              ["CGPA", education.cgpa],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-line pb-2">
                <dt className="text-muted">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
