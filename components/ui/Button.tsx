import { NavigationLink } from "@/components/ui/NavigationLink";
import { type ComponentPropsWithoutRef, type ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white hover:bg-accent-hover border border-accent hover:border-accent-hover",
  secondary:
    "bg-white text-foreground hover:bg-surface border border-border hover:border-gray-300",
  outline:
    "bg-transparent text-foreground hover:bg-surface border border-border hover:border-gray-300",
  ghost: "bg-transparent text-foreground hover:bg-surface border border-transparent",
};

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
  href?: string;
  external?: boolean;
  icon?: ReactNode;
};

export function Button({
  variant = "primary",
  href,
  external,
  icon,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${variantStyles[variant]} ${className}`;

  const content = (
    <>
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </>
  );

  if (href) {
    const isMailOrTel = href.startsWith("mailto:") || href.startsWith("tel:");

    if (isMailOrTel) {
      return (
        <a href={href} className={classes}>
          {content}
        </a>
      );
    }

    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {content}
        </a>
      );
    }

    return (
      <NavigationLink href={href} className={classes}>
        {content}
      </NavigationLink>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
