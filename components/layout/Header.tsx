"use client";

import Link from "next/link";
import { site } from "@/lib/site";

const navLinks = [
  { href: "/#projects", label: "Projects" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-sm font-semibold text-foreground transition-colors hover:text-accent"
        >
          {site.name.split(" ")[0]} {site.name.split(" ")[1]}
        </Link>
        <nav
          className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 md:gap-8"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
