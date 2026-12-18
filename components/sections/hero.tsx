import { Arrow } from "@/components/site/section-heading";
import { CoffeeScene } from "@/components/site/coffee-scene";
import { TermDefinition } from "@/components/site/term-definition";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative mx-auto grid min-h-[min(900px,100svh)] w-[min(1180px,calc(100%-2.5rem))] items-center gap-6 pb-6 pt-28 md:w-[min(1180px,calc(100%-4rem))] md:grid-cols-[1fr_1fr] md:grid-rows-[1fr_auto] md:pb-12 md:pt-28" id="top">
      <div className="relative z-10 max-w-xl">
        <p className="relative mb-6 flex items-center gap-x-1 text-[clamp(10px,3vw,12px)] sm:gap-x-2 font-medium text-mocha">
          <TermDefinition
            align="left"
            definition="Designing systems that can plan, use tools, and act toward a goal."
            term="Agentic Engineering"
          />
          <span aria-hidden="true"> · </span>
          <TermDefinition
            definition="Starting without a complete map, then learning by building, testing, and understanding each layer."
            term="Zero-Knowledge (ZK)"
          />
          <span aria-hidden="true"> · </span>
          <TermDefinition
            align="right"
            definition="The physical layer: circuits, sensors, embedded boards, and robots."
            term="Hardware"
          />
        </p>
        <h1 className="font-serif text-[clamp(3rem,7.2vw,6rem)] leading-[.98] tracking-[-.055em] max-md:text-[clamp(2.7rem,13vw,5rem)]">
          I build<br />intelligence
          <br />
          <em className="text-mocha">you can touch.</em>
        </h1>
        <p className="mt-6 max-w-[27rem] text-base leading-7 text-muted md:text-lg md:leading-8">
          I&apos;m Arunya. I build AI agents, embedded systems, and robots. I learn by tracing how each layer works, from the first circuit to the final line of code.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <Button asChild className="max-sm:px-4">
            <a href="#work">See selected work <span aria-hidden="true">↓</span></a>
          </Button>
          <a
            className="inline-flex items-center gap-2 text-sm font-bold text-mocha transition hover:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mocha"
            href="https://github.com/Ester-D-Kate"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit GitHub <Arrow />
          </a>
        </div>
      </div>
      <CoffeeScene />
      <div className="hidden items-end justify-between gap-6 border-t border-line pt-4 pr-4 text-[.68rem] font-bold uppercase tracking-[.11em] text-muted md:col-span-2 md:flex">
        <p className="shrink-0">Amritsar, India</p>
        <p className="flex min-w-0 items-center justify-end gap-2 text-right leading-5">
          <span className="size-2 shrink-0 rounded-full bg-sage" />
          <span>Open to ambitious experiments</span>
        </p>
      </div>
    </section>
  );
}
