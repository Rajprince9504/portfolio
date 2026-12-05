import { ExternalLink, Github } from "lucide-react";
import { project } from "@/lib/data";
import { Placeholder, Section } from "./Section";

export function Projects() {
  return (
    <Section id="projects" title="Featured project">
      <article className="rounded-md border border-line bg-white">
        <header className="border-b border-line p-6 md:p-8">
          <h3 className="text-[1.5rem] font-semibold leading-tight tracking-[-0.02em] md:text-[1.75rem]">{project.title}</h3>
          <p className="mt-3 max-w-prose text-muted">{project.summary}</p>
          <div className="mt-6 flex flex-wrap gap-3 text-[15px] font-medium">
            <a href="https://github.com/Rajprince9504/Turismo-AI-Powered-Travel-Planning" className="inline-flex items-center gap-2 rounded-md bg-ink px-3.5 py-2 text-white transition-colors hover:bg-black">
              <Github size={15} aria-hidden /> Source code
            </a>
            <a href="https://turismo-ai.vercel.app/" className="inline-flex items-center gap-2 rounded-md border border-line px-3.5 py-2 transition-colors hover:border-ink/30">
              <ExternalLink size={15} aria-hidden /> Live demo
            </a>
          </div>
        </header>

        <div className="grid gap-10 p-6 md:p-8 lg:grid-cols-2">
          <div>
            <h4 className="font-semibold">The problem</h4>
            <p className="mt-2 text-[15px] leading-relaxed text-muted"><Placeholder>{project.problem}</Placeholder></p>

            <h4 className="mt-8 font-semibold">Key features</h4>
            <ul className="mt-2 space-y-1.5 text-[15px] text-muted">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3"><span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />{f}</li>
              ))}
            </ul>

            <h4 className="mt-8 font-semibold">Built with</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <li key={t} className="rounded-md bg-accent-soft px-2.5 py-1 text-[14px] text-accent-dark">{t}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold">How a request flows</h4>
            <p className="mt-1 text-[14px] text-muted">Draft architecture. Adjust it to match your implementation.</p>
            <ol className="mt-5">
              {project.flow.map((f, i) => (
                <li key={f.step} className="relative grid grid-cols-[1.75rem_1fr] gap-3 pb-6 last:pb-0">
                  {i < project.flow.length - 1 && <span aria-hidden className="absolute left-[0.8125rem] top-7 h-[calc(100%-1.75rem)] w-px bg-line" />}
                  <span aria-hidden className="z-10 flex h-[1.625rem] w-[1.625rem] items-center justify-center rounded-full border border-accent bg-white text-[12px] font-medium text-accent">{i + 1}</span>
                  <div>
                    <p className="text-[15px] font-medium leading-[1.6rem]">{f.step} <span className="font-normal text-accent">{f.tool}</span></p>
                    <p className="text-[14px] text-muted">{f.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </article>
    </Section>
  );
}
