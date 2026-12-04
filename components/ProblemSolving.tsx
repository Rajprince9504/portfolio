import { ArrowUpRight } from "lucide-react";
import { leetcode, profile } from "@/lib/data";
import { Section } from "./Section";

export function ProblemSolving() {
  return (
    <Section id="problem-solving" title="Problem solving">
      <div className="max-w-prose">
        <p className="text-[1.5rem] font-semibold leading-snug tracking-[-0.02em]">{leetcode.solved} LeetCode problems solved</p>
        <p className="mt-3 text-muted">
          Regular practice with data structures and algorithms. It builds the habit of reasoning about edge cases and time complexity before writing code.
        </p>
        <a href={profile.leetcode} className="mt-5 inline-flex items-center gap-1.5 border-b border-accent pb-0.5 text-[15px] font-medium text-accent transition-colors hover:text-accent-dark">
          View LeetCode profile <ArrowUpRight size={15} aria-hidden />
        </a>
      </div>
    </Section>
  );
}
