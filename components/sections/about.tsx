import { CatMark } from "@/components/site/cat-mark";

export function About() {
  return (
    <section className="mx-auto w-[min(1180px,calc(100%-2.5rem))] py-24 md:w-[min(1180px,calc(100%-4rem))] md:py-24" id="about">
      <div className="reveal grid gap-12 md:grid-cols-[.45fr_1.55fr] md:gap-20">
        <div className="flex items-start gap-4">
          <CatMark className="w-12 shrink-0 text-mocha" />
          <p className="pt-1 text-xs leading-6 text-muted">A maker at every layer</p>
        </div>
        <div>
          <blockquote className="max-w-5xl font-serif text-[clamp(2.5rem,5vw,5.5rem)] leading-[.95] tracking-[-.06em]">
            I like the point where an idea stops being a prompt and starts
            <em className="text-mocha"> sensing, proving, moving, or helping.</em>
          </blockquote>
          <div className="mt-12 grid gap-6 text-sm leading-7 text-muted md:grid-cols-2">
            <p>My work lives between the digital and physical: agentic AI, privacy-minded systems, embedded electronics, robotics, and assistive technology.</p>
            <p>I define the problem, learn what the system needs, and build across the stack until the whole thing works—not just the demo.</p>
          </div>
        </div>
      </div>
      <div className="metrics surface reveal mt-14 grid lg:grid-cols-3">
        {[
          ["10+", "complete hardware–software systems"],
          ["2", "engineering degrees in progress"],
          ["’23—now", "learning by making"],
        ].map(([value, label]) => (
          <div className="flex flex-wrap items-center justify-between gap-3 border-line p-6 max-lg:border-b lg:flex-col lg:items-start lg:border-r lg:p-9 last:border-0" key={value}>
            <strong className="whitespace-nowrap font-serif text-5xl tracking-[-.06em] lg:text-6xl">{value}</strong>
            <span className="lg:text-left text-xs leading-5 text-muted">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
