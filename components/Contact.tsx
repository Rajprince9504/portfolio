import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import { Section } from "./Section";

export function Contact() {
  const links = [
    {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      Icon: Mail,
      external: false,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/prince-raj-11a97b214",
      href: profile.linkedin,
      Icon: Linkedin,
      external: true,
    },
    {
      label: "GitHub",
      value: "github.com/Rajprince9504",
      href: profile.github,
      Icon: Github,
      external: true,
    },
  ];

  return (
    <Section id="contact" title="Contact">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
        <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          I&apos;m open to software developer roles, internships, and interesting web projects.
          Email is the quickest way to reach me.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {links.map(({ label, value, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="group flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-4 transition-colors hover:border-emerald-500/50"
            >
              <div className="flex items-center justify-between text-slate-400">
                <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider">
                  <Icon className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  {label}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-400"
                  aria-hidden="true"
                />
              </div>
              <span className="mt-3 break-all text-sm font-medium text-slate-100 group-hover:text-emerald-300">
                {value}
              </span>
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}