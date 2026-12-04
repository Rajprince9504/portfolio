import type { ReactNode } from "react";

type Props = { id: string; title: string; children: ReactNode };

export function Section({ id, title, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-14 border-t border-line py-16 md:py-24">
      <div className="mx-auto grid max-w-content gap-6 px-6 md:grid-cols-[11rem_1fr] md:gap-12">
        <h2 id={`${id}-heading`} className="text-[1.0625rem] font-semibold tracking-tight md:pt-1">
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export function Placeholder({ children }: { children: ReactNode }) {
  return <span className="rounded-sm bg-accent-soft px-1 text-accent-dark">{children}</span>;
}
