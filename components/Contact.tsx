import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import { Section } from "./Section";

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: "LinkedIn", value: "linkedin.com/in/prince-raj-11a97b214", href: profile.linkedin, Icon: Linkedin },
  { label: "GitHub", value: "github.com/Rajprince9504", href: profile.github, Icon: Github },
];

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-prose">I'm open to software developer roles and interesting projects. Email is the quickest way to reach me.</p>
      <ul className="mt-8 border-t border-line">
        {links.map(({ label, value, href, Icon }) => (
          <li key={label} className="border-b border-line">
            <a href={href} className="group grid grid-cols-[1.25rem_6rem_1fr] items-center gap-3 py-4 transition-colors hover:text-accent sm:grid-cols-[1.25rem_7rem_1fr]">
              <Icon size={17} aria-hidden className="text-muted group-hover:text-accent" />
              <span className="text-muted">{label}</span>
              <span className="break-all">{value}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
