import { ReactNode } from "react";

export default function Section({
  id, title, subtitle, children,
}: { id: string; title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 max-w-xl text-muted">{subtitle}</p>}
      <div className="mt-12">{children}</div>
    </section>
  );
}
