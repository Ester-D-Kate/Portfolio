import type { CSSProperties } from "react";

import { Arrow } from "./section-heading";
import { CatMark } from "./cat-mark";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type { Project, ProjectIcon } from "@/data/portfolio";

const toneClasses: Record<string, string> = {
  cream: "[--tone:#f5efe3]",
  sage: "[--tone:#dbe2d2]",
  sand: "[--tone:#ead8ba]",
  clay: "[--tone:#e7b79d]",
  moss: "[--tone:#cdd4bb]",
  blue: "[--tone:#c9d7db]",
  rose: "[--tone:#e5c4bd]",
};

const iconPaths: Record<Exclude<ProjectIcon, "cat" | "audio">, string> = {
  eye: "/project-icons/eye.svg",
  "hand-pointer": "/project-icons/hand-pointer.svg",
  robot: "/project-icons/robot.svg",
  microchip: "/project-icons/microchip.svg",
  recycle: "/project-icons/recycle.svg",
  "heart-pulse": "/project-icons/heart-pulse.svg",
};

function getSourceLabel(source: Project["source"]) {
  if (source === "release") {
    return "Release build";
  }

  if (source === "private") {
    return "Private build";
  }

  return "Open source build";
}

function ProjectIconMark({ icon }: { icon: ProjectIcon }) {
  if (icon === "cat") {
    return (
      <CatMark
        className="relative w-24 text-mocha transition duration-500 group-hover:rotate-3"
      />
    );
  }

  if (icon === "audio") {
    return (
      <span className="waveform" aria-hidden="true">
        {[14, 28, 44, 24, 56, 38, 20, 32, 12].map((height, index) => (
          <i key={height} style={{ height, animationDelay: `-${index * 0.27}s` }} />
        ))}
      </span>
    );
  }

  const iconStyle: CSSProperties = {
    maskImage: `url(${iconPaths[icon]})`,
    WebkitMaskImage: `url(${iconPaths[icon]})`,
  };

  return (
    <span
      className="relative block size-16 bg-current [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]"
      style={iconStyle}
      aria-hidden="true"
    />
  );
}

export function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <Card
      className={
        "project surface reveal group relative flex flex-col overflow-clip " +
        (toneClasses[project.tone] ?? toneClasses.cream) +
        (featured ? " featured md:col-span-2" : "")
      }
    >
      <CardHeader className="gap-7 p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[.65rem] font-bold uppercase tracking-[.13em] text-mocha">
          <span>{project.number}</span>
          <Badge variant="status">{project.status}</Badge>
          <span className="ml-auto text-right">{project.type}</span>
        </div>
        <div className="project-art" aria-hidden="true">
          <div className="project-icon" data-icon={project.icon}>
            <ProjectIconMark icon={project.icon} />
          </div>
        </div>
        <div>
          <h3 className="font-serif text-4xl leading-none tracking-[-.05em] lg:text-5xl">
            {project.name}
          </h3>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
            {project.description}
          </p>
        </div>
      </CardHeader>
      <CardContent className="px-5 pb-7 sm:px-8">
        <ul className="flex flex-wrap gap-2" aria-label={project.name + " technologies"}>
          {project.stack.map((item) => (
            <li
              className="rounded-full border border-current/15 px-3 py-1.5 font-mono text-[.65rem] uppercase tracking-[.08em] text-mocha"
              key={item}
            >
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="project-footer flex items-center flex-wrap justify-between gap-4 border-t border-current/10 px-5 py-5 sm:px-8">
        <span className="text-xs font-semibold text-muted">{getSourceLabel(project.source)}</span>
        <div className="flex flex-wrap items-center justify-end gap-4">
          {project.href ? (
            <a
              className="inline-flex items-center gap-2 text-xs font-bold text-mocha transition hover:text-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mocha"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={"Open " + project.name + " on GitHub"}
            >
              {project.source === "release" ? "Releases" : "Repository"} <Arrow />
            </a>
          ) : null}
          {project.liveHref ? (
            <a
              className="inline-flex items-center gap-2 text-xs font-bold text-mocha transition hover:text-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mocha"
              href={project.liveHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={"Open the live " + project.name + " site"}
            >
              Live site <Arrow />
            </a>
          ) : null}
        </div>
      </CardFooter>
    </Card>
  );
}
