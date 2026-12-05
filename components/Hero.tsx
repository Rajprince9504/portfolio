import { ArrowDown, Download, Github, Linkedin } from "lucide-react";
import { profile } from "@/lib/data";

const facts = [
  ["Education", "B.Tech, Computer Science and Engineering"],
  ["Focus", "Scalable web applications"],
  ["Core stack", "React, Next.js, Node.js, MongoDB"],
  ["Languages", "Java, C, TypeScript"],
];

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="scroll-mt-14 pb-16 pt-16 md:pb-24 md:pt-28">
      <div className="mx-auto grid max-w-content gap-14 px-6 lg:grid-cols-[1fr_19rem] lg:gap-20">
        <div>
          <p className="text-[15px] text-muted">{profile.name}, Software developer</p>
          <h1 id="hero-heading" className="mt-4 max-w-[22ch] text-[2.25rem] font-semibold leading-[1.12] tracking-[-0.025em] md:text-[3rem]">
            Building scalable web applications, one problem at a time.
          </h1>
          <p className="mt-6 max-w-prose text-muted">
            I work across the stack with React, Next.js, Node.js and MongoDB. I care about solid fundamentals: clear data flow, honest interfaces and code that stays easy to change.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-accent-dark">
              View projects <ArrowDown size={15} aria-hidden />
            </a>

            <a
              href="https://drive.google.com/file/d/1RQ3PKhlH4JePdz9C4lRoIWKMHyAAOry3/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-4 py-2.5 text-[15px] font-medium transition-colors hover:border-ink/30"
            >
              <Download size={15} aria-hidden />
              View / Download Resume
            </a>

          </div>
          <div className="mt-8 flex gap-5 text-[15px] text-muted">
            <a href={profile.github} className="inline-flex items-center gap-2 transition-colors hover:text-ink"><Github size={16} aria-hidden /> GitHub</a>
            <a href={profile.linkedin} className="inline-flex items-center gap-2 transition-colors hover:text-ink"><Linkedin size={16} aria-hidden /> LinkedIn</a>
          </div>
        </div>

        <dl className="self-end border-t border-line text-[15px]">
          {facts.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6rem_1fr] gap-3 border-b border-line py-3">
              <dt className="text-muted">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
