import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-line py-8 text-[14px] text-muted">
      <div className="mx-auto flex max-w-content flex-wrap justify-between gap-2 px-6">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>Built with Next.js, TypeScript and Tailwind CSS</p>
      </div>
    </footer>
  );
}
