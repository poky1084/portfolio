import { type ReactNode } from "react";

type SectionProps = {
  id?: string;
  title?: string;
  description?: string;
  alt?: boolean;
  children: ReactNode;
};

export function Section({ id, title, description, alt, children }: SectionProps) {
  return (
    <section
      id={id}
      className={`py-20 md:py-24 ${alt ? "bg-surface" : "bg-background"}`}
    >
      <div className="mx-auto max-w-6xl px-6">
        {(title || description) && (
          <div className="mb-12 max-w-2xl">
            {title && (
              <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-lg text-muted">{description}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
