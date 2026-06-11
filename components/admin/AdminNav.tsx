import Link from "next/link";
import { signOut } from "@/lib/admin/actions";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/assistant", label: "AI Assistant" },
  { href: "/admin/settings", label: "Settings" },
];

export function AdminNav() {
  return (
    <header className="border-b border-border bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-8">
          <Link href="/admin" className="text-sm font-semibold text-foreground">
            Portfolio Admin
          </Link>
          <nav className="hidden gap-6 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/" className="text-sm text-muted hover:text-foreground">
            View site
          </Link>
          <form action={signOut}>
            <button
              type="submit"
              className="text-sm font-medium text-accent hover:text-accent-hover"
            >
              Sign out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
