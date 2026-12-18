import { Arrow } from "@/components/site/section-heading";

const socialLinks = [
  ["GitHub", "https://github.com/Ester-D-Kate"],
  ["LinkedIn", "https://www.linkedin.com/in/arunya-436bb128a/"],
  ["X / Twitter", "https://x.com/Ester_D_Kate"],
  ["Instagram", "https://www.instagram.com/ester.d.kate/"],
] as const;

export function Contact() {
  return (
    <section className="surface reveal relative mx-auto w-[min(1180px,calc(100%-2.5rem))] my-24 p-5 sm:p-10 md:w-[min(1180px,calc(100%-4rem))] lg:p-16" id="contact">
      <div className="saucer" aria-hidden="true"><span /></div>
      <p className="font-mono text-xs uppercase tracking-[.13em] text-mocha">Say hello · 04</p>
      <h2 className="mt-6 max-w-2xl font-serif text-[clamp(2.5rem,6vw,5rem)] leading-[.98] tracking-[-.05em]">
        Have an odd, difficult,
        <br />
        <em className="text-mocha">wonderful</em> idea?
      </h2>
      <p className="mt-10 max-w-xl text-base leading-8 text-muted">
        I&apos;m always happy to talk about intelligent systems, privacy, unusual hardware, useful robots—or the right way to make coffee.
      </p>
      <a className="mt-10 inline-flex items-center gap-3 border-b-2 border-mocha pb-3 font-serif text-[clamp(1rem,5vw,1.5rem)] text-mocha transition hover:text-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mocha" href="mailto:mahajanarunya@gmail.com">
        mahajanarunya@gmail.com <Arrow />
      </a>
      <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-5 text-sm font-bold text-mocha">
        {socialLinks.map(([label, href]) => (
          <a
            className="inline-flex items-center gap-2 transition hover:text-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mocha"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            key={label}
          >
            {label}
            <Arrow />
          </a>
        ))}
      </div>
    </section>
  );
}
