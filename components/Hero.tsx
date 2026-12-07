import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { profile } from "@/lib/data";

const facts = [
  { label: "Education", value: "B.Tech, Computer Science & Engineering" },
  { label: "Focus", value: "Full-Stack Web Apps & AI Workflows" },
  { label: "Core Stack", value: "React, Next.js, Node.js, MongoDB" },
  { label: "Languages", value: "Java, C, TypeScript" },
];

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="scroll-mt-24 pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Open to Software Developer roles
        </div>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-slate-400">
              {profile.name} &middot; Full-Stack Software Developer
            </p>
            <h1
              id="hero-heading"
              className="mt-3 text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl"
            >
              I build practical web apps with clear interfaces and reliable backends.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              I work across React, Next.js, Node.js, and MongoDB—turning ideas into working products,
              like an AI-powered travel planner that connects place recommendations, geocoding, and
              drivable routes in one flow.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-medium text-slate-950 transition-colors hover:bg-emerald-400"
              >
                View projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                View / Download Resume
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-slate-400">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <aside className="lg:col-span-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Quick Snapshot
            </p>
            <dl className="mt-4 divide-y divide-slate-800">
              {facts.map((item) => (
                <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                  <dt className="text-xs text-slate-400">{item.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-slate-100">{item.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}