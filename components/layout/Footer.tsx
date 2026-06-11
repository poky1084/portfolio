import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted md:flex-row">
        <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p>AI Automation & Full-Stack Development</p>
      </div>
    </footer>
  );
}
