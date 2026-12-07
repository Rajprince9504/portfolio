import { profile } from "@/lib/data";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="flex justify-center md:col-span-4">
            <div className="relative w-full max-w-[260px]">
              <img
                src="/avatar.jpg"
                alt={`${profile.name} portrait`}
                className="aspect-[4/5] w-full rounded-2xl border border-slate-700/80 object-cover shadow-lg"
              />
              <div className="mt-3 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2 text-xs">
                <span className="truncate text-slate-400">{profile.college}</span>
                <span className="ml-2 shrink-0 font-medium text-emerald-400">Full-Stack</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base md:col-span-8">
            <p>
              I&apos;m {profile.name}, a B.Tech Computer Science student from{" "}
              <strong className="font-medium text-white">{profile.college}</strong>, spending most of
              my time building full-stack web apps with React, Next.js, Node.js, and MongoDB. I like
              starting with a messy real-world problem and turning it into something simple and
              usable.
            </p>
            <p>
              One of my favourite builds is an AI-powered travel planner where a user types a rough
              trip idea and gets place suggestions, coordinates, and a drivable route together using
              Mistral AI, Nominatim, and OSRM—without jumping across five different tabs.
            </p>
            <p>
              Outside of shipping features, I spend time on LeetCode practicing DSA so my logic
              holds up under pressure and edge cases. Right now, I&apos;m looking for software
              developer roles where I can learn fast, write clean code, and ship things people
              actually use.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}