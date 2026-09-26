"use client";

import type { ComponentType, ReactNode } from "react";
import { Briefcase } from "reicon-react";
import { Button } from "@/components/ui/button";
import { portfolioData } from "@/config/portfolio-data";
import { useUiSounds } from "@/hooks/use-ui-sounds";

export function ExperienceSection() {
  const { experiences } = portfolioData;
  const { playHover } = useUiSounds();

  const renderTimelineLogo = (Logo: ComponentType | undefined, fallback: ReactNode) => (
    <Button
      variant="secondary"
      size="icon"
      className="w-10 h-10 rounded-xl relative z-[1] flex items-center justify-center p-1.5 transition-transform hover:scale-105 cursor-default overflow-hidden shadow-2xs [&_svg]:size-auto [&_svg]:max-w-full [&_svg]:max-h-full [&_img]:object-contain"
    >
      {Logo ? <Logo /> : fallback}
    </Button>
  );

  return (
    <section id="experience" aria-labelledby="experience-heading" className="flex flex-col w-full">
      {/* Experience Header */}
      <div className="sticky top-0 z-20 scroll-mt-14">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
        <div className="relative px-4 sm:px-6 py-4 flex items-center">
          <h2 id="experience-heading" className="font-mono font-medium text-lg tracking-tight text-foreground/90">
            Experience
          </h2>
        </div>
      </div>

      {/* Experience Content */}
      <div className="px-4 sm:px-6 py-5 border-b border-border/40 pb-10">
        <div className="flex flex-col relative" role="list">
          {experiences.map((exp, idx) => (
            <article
              key={idx}
              role="listitem"
              itemScope
              itemType="https://schema.org/WorkExperience"
              className="flex gap-4 sm:gap-5 relative group pb-8 last:pb-1"
              onMouseEnter={playHover}
            >
              {/* Timeline Connector & Badge Container */}
              <div className="flex flex-col items-center flex-shrink-0 relative" aria-hidden="true">
                {renderTimelineLogo(
                  exp.logo,
                  <Briefcase className="w-4 h-4 text-muted-foreground" />
                )}

                {/* Seamless Continuous Line */}
                {idx !== experiences.length - 1 && (
                  <div className="w-[1.5px] bg-gradient-to-b from-border via-border/60 to-border/30 flex-1 my-1" />
                )}
              </div>

              {/* Content Block */}
              <div className="flex flex-col pt-0.5 w-full pb-1">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 sm:gap-0">
                  <h3 itemProp="roleName" className="font-bold text-[16.5px] tracking-tight text-foreground group-hover:text-primary transition-colors">
                    {exp.role}
                  </h3>
                  <time className="text-muted-foreground/80 font-mono text-xs tracking-tight">
                    {exp.period}
                  </time>
                </div>

                <div className="flex items-center gap-2 mt-0.5">
                  <span itemProp="hiringOrganization" className="text-foreground/80 text-[14px] font-medium">
                    {exp.company}
                  </span>
                </div>

                {exp.description && (
                  <p itemProp="description" className="mt-2 text-[14px] leading-relaxed text-muted-foreground/90 max-w-lg">
                    {exp.description}
                  </p>
                )}

                <ul aria-label={`Skills used at ${exp.company}`} className="flex flex-wrap gap-1.5 mt-3 list-none p-0">
                  {exp.skills.map((skill) => (
                    <li
                      key={skill}
                      className="bg-muted/40 hover:bg-muted/70 text-foreground/80 px-2.5 py-0.5 rounded-md border border-border/40 text-[12px] font-medium transition-colors cursor-default"
                      onMouseEnter={playHover}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
