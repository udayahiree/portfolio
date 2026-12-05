"use client";

import { portfolioData } from "@/config/portfolio-data";
import { useUiSounds } from "@/hooks/use-ui-sounds";

export function SkillsSection({ compact = false }: { compact?: boolean }) {
  const { skills } = portfolioData;
  const { playHover } = useUiSounds();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className={`flex flex-col w-full border-t border-border/40 ${
        compact ? "py-6" : "px-4 sm:px-6 py-8"
      }`}
    >
      <div className="mb-5">
        <h2
          id="skills-heading"
          className="font-semibold text-[15px] tracking-tight text-foreground"
        >
          Skills &amp; Tools
        </h2>
      </div>

      <div className="flex flex-col gap-5">
        {skills.map((group) => (
          <div key={group.category} className="flex flex-col gap-2">
            <h3 className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              {group.category}
            </h3>
            <ul
              aria-label={`${group.category} competencies`}
              className="flex flex-wrap gap-1.5 list-none p-0"
            >
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="px-2.5 py-1 bg-muted/35 hover:bg-muted/70 border border-border/50 text-foreground/85 hover:text-foreground rounded-md text-xs font-medium transition-colors cursor-default"
                  onMouseEnter={playHover}
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
