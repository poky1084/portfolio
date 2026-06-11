"use client";

import { type ReactNode } from "react";

type NavigationLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

export function NavigationLink({ href, className, children }: NavigationLinkProps) {
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        window.location.assign(href);
      }}
    >
      {children}
    </a>
  );
}
