import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-prose space-y-5">
        <p>
          I'm a software developer with a B.Tech in Computer Science and Engineering. My interests sit between frontend development and the backend systems behind it: how an interface feels, and how the data underneath it is shaped, validated and served.
        </p>
        <p>
          I learn by building. Each project starts with a real question, such as how to turn a free-text request into a usable route, and I pick up whatever the answer needs, from schema validation to routing engines.
        </p>
        <p>
          I practise data structures and algorithms regularly, which keeps my fundamentals sharp and makes me more careful about complexity in everyday code.
        </p>
      </div>
    </Section>
  );
}
