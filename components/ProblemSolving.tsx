import { ArrowUpRight } from "lucide-react";
import { leetcode, profile } from "@/lib/data";
import { Section } from "./Section";

export function ProblemSolving() {
  return (
    <Section id="problem-solving" title="Problem solving">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              Data Structures &amp; Algorithms
            </div>
            <h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">
  500+ LeetCode problems solved
</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
              {leetcode.summary}
            </p>
          </div>

          <a
            href={profile.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950/70 px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
          >
            View LeetCode profile
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </Section>
  );
}