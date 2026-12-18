import { achievements } from "@/data/portfolio";
import { SectionHeading } from "@/components/site/section-heading";

const timeline = [
  ["Dec ’25 — May ’26", "Software Development Intern", "Autonomic Solutions Inc.", "Agentic Engineering & Backend", "Built a multi-tenant RAG-as-a-Service platform with agentic orchestration, dynamic and main agents, and multiple connectors."],
  ["Jun — Aug ’25", "Research Intern", "IIT Kanpur", "HCI, Robotics & Assistive Technology", "Developed wearable and remote eye tracking, an eye-controlled TurtleBot interface for ICU patients, and a spherical Ball Bot proof of concept."],
  ["2024 — 2028", "BS · Electronics & Systems", "IIT Madras", "Building the systems foundation", ""],
  ["2023 — 2027", "BTech · Electronics & Communication", "Guru Nanak Dev University", "Where the making started", ""],
];

export function Journey() {
  return (
    <>
      <section className="mx-auto w-[min(1180px,calc(100%-2.5rem))] py-24 md:w-[min(1180px,calc(100%-4rem))] md:py-24" id="experience">
        <SectionHeading
          eyebrow="The journey · 03"
          title="Learning in public."
          copy="Research, production software, two degrees, and a lot of workbench experiments."
        />
        <div className="timeline surface divide-y divide-line">
          {timeline.map(([date, role, place, detail, description]) => (
            <article className="reveal grid gap-4 py-8 lg:grid-cols-[.52fr_1fr_1fr] lg:gap-8" key={date}>
              <p className="font-mono text-xs uppercase tracking-[.1em] text-mocha">{date}</p>
              <div>
                <p className="text-sm text-muted">{role}</p>
                <h3 className="mt-2 font-serif text-3xl tracking-[-.04em]">{place}</h3>
              </div>
              <div>
                <p className="text-sm font-semibold">{detail}</p>
                {description ? <p className="mt-3 max-w-md text-sm leading-7 text-muted">{description}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="awards bg-espresso py-24 text-paper-light md:py-32">
        <div className="reveal mx-auto grid w-[min(1180px,calc(100%-2.5rem))] gap-14 md:w-[min(1180px,calc(100%-4rem))] lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[.13em] text-[#ffc797]">Small victories</p>
            <h2 className="mt-5 font-serif text-6xl leading-[.86] tracking-[-.06em] md:text-7xl">Built, broken,<br /><em className="text-[#ffc797]">awarded.</em></h2>
          </div>
          <div className="divide-y divide-white/15 border-y border-white/15">
            {achievements.map((achievement, index) => (
              <div className="award flex items-center gap-5 py-5 text-sm" key={achievement}>
                <span className="font-mono text-xs text-[#ffc797]">0{index + 1}</span>
                <strong>{achievement}</strong>
                <i aria-hidden="true" className="ml-auto text-[#ffc797]">✦</i>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
