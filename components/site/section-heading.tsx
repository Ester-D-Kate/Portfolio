import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Arrow() {
  return (
    <ArrowUpRight
      className="size-4"
      aria-hidden="true"
    />
  );
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  titleClassName,
  copyClassName,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  titleClassName?: string;
  copyClassName?: string;
}) {
  return (
    <div className="section-heading reveal mb-12 grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end">
      <p className="lg:col-span-2 font-mono text-[.68rem] font-bold uppercase tracking-[.13em] text-mocha">
        <span className="inline-flex items-center gap-3 border-b border-current pb-2">
          <span className="h-px w-10 bg-current" />
          {eyebrow}
        </span>
      </p>
      <h2
        className={cn(
          "font-serif text-5xl leading-[.98] tracking-[-.05em] md:text-7xl lg:text-[clamp(4rem,6vw,5rem)]",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {copy ? (
        <p className={cn("max-w-xl text-sm leading-7 text-muted", copyClassName)}>
          {copy}
        </p>
      ) : null}
    </div>
  );
}
