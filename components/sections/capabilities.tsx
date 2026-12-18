import { BrainCircuit, ShieldCheck, PanelsTopLeft, Cpu } from "lucide-react";
import { skillGroups } from "@/data/portfolio";
import { SectionHeading } from "@/components/site/section-heading";

const icons = [BrainCircuit, ShieldCheck, PanelsTopLeft, Cpu];

export function Capabilities() {
  const ticker = ["FastAPI", "ESP32", "RAG", "OpenCV", "ROS", "TypeScript", "MQTT", "Circuits"];
  return (
    <section className="mx-auto w-[min(1180px,calc(100%-2.5rem))] py-24 md:w-[min(1180px,calc(100%-4rem))] md:py-24" id="capabilities">
      <SectionHeading
        eyebrow="What I work with · 02"
        title="Across the whole machine."
        copy="The interesting problems rarely stay inside one discipline. I often start with zero knowledge, then learn the process by building, testing, and understanding each layer."
        titleClassName="max-w-[36rem]"
        copyClassName="max-w-[26rem]"
      />
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group, index) => {
          const Icon = icons[index] ?? Cpu;
          return (
            <article className="skill surface reveal p-6 md:p-8" key={group.title}>
              <div className="flex items-start justify-between">
                <span className="skill-icon"><Icon aria-hidden="true" /></span>
                <span className="text-right text-xs text-muted">{group.note}</span>
              </div>
              <h3 className="mt-8 font-serif text-4xl tracking-[-.05em]">{group.title}</h3>
              <ul className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    className="rounded-full border border-line px-3 py-2 text-xs text-muted"
                    key={skill}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
      <div className="technologies reveal mt-12 flex justify-center flex-wrap gap-x-6 gap-y-3 border-y border-line py-5 font-mono text-xs uppercase tracking-[.12em] text-mocha" aria-label="Selected technologies">
        {ticker.map((item) => (
          <span className="inline-flex items-center gap-6" key={item}>
            {item}
            <i aria-hidden="true">✦</i>
          </span>
        ))}
      </div>
    </section>
  );
}
