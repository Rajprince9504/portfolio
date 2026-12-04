import { Placeholder, Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="max-w-prose rounded-md border border-dashed border-line p-6">
        <p className="font-medium"><Placeholder>[Role] at [Organisation]</Placeholder></p>
        <p className="mt-1 text-[15px] text-muted"><Placeholder>[Start date] to [End date]</Placeholder></p>
        <p className="mt-3 text-[15px] text-muted">
          Add internships, freelance work or open-source contributions in <code className="text-[14px]">components/Experience.tsx</code>. Leave this section out until you have something real to list.
        </p>
      </div>
    </Section>
  );
}
