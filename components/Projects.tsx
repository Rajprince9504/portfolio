import { ExternalLink, GitBranch } from "lucide-react";
import { project } from "@/lib/data";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
        <div className="flex flex-col gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Featured Project
            </p>
            <h3 className="mt-1.5 text-2xl font-semibold text-white">
              {project.title}
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.summary}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
            >
              <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
              Source code
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-medium text-slate-950 transition-colors hover:bg-emerald-400"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Live demo
            </a>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h4 className="text-sm font-semibold text-white">The problem</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {project.problem}
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">Key features</h4>
              <ul className="mt-2 space-y-2 text-sm text-slate-300">
                {project.features.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">Built with</h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-700/80 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h4 className="text-sm font-semibold text-white">How a request flows</h4>
            <ol className="mt-3 space-y-3">
              {project.flow.map((item, index) => (
                <li
                  key={item.step}
                  className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-medium text-white">
                      {index + 1}. {item.step}
                    </span>
                    <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-300">
                      {item.tools}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </article>
    </Section>
  );
}