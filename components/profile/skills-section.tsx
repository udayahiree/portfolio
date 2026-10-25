"use client";

import { portfolioData } from "@/config/portfolio-data";
import { useUiSounds } from "@/hooks/use-ui-sounds";

export function SkillsSection() {
  const { skills } = portfolioData;
  const { playHover } = useUiSounds();

  return (
    <section id="skills" aria-labelledby="skills-heading" className="flex flex-col w-full">
      {/* Skills Header */}
      <div className="sticky top-0 z-20 scroll-mt-14">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
        <div className="relative px-4 sm:px-6 py-4 flex items-center">
          <h2 id="skills-heading" className="font-semibold text-lg sm:text-xl tracking-tight text-foreground">
            Skills & Tools
          </h2>
        </div>
      </div>

      {/* Skills Content */}
      <div className="px-4 sm:px-6 py-5 border-b border-border/40 pb-10">
        <div className="flex flex-col gap-6">
          {skills.map((group) => (
            <div key={group.category} className="flex flex-col gap-2.5">
              <h3 className="font-semibold text-xs font-mono uppercase tracking-wider text-muted-foreground">
                {group.category}
              </h3>
              <ul aria-label={`${group.category} competencies`} className="flex flex-wrap gap-2 list-none p-0">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="px-3 py-1 bg-background border border-border/70 shadow-xs text-foreground rounded-lg text-xs sm:text-sm font-medium hover:border-primary/50 hover:bg-muted/30 transition-colors cursor-default"
                    onMouseEnter={playHover}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
