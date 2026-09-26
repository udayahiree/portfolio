"use client";

import type { ComponentType, ReactNode } from "react";
import { GraduationCap } from "reicon-react";
import { Button } from "@/components/ui/button";
import { portfolioData } from "@/config/portfolio-data";
import { useUiSounds } from "@/hooks/use-ui-sounds";

export function EducationSection() {
  const { education } = portfolioData;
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
    <section id="education" aria-labelledby="education-heading" className="flex flex-col w-full">
      {/* Education Header */}
      <div className="sticky top-0 z-20 scroll-mt-14">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
        <div className="relative px-4 sm:px-6 py-4 flex items-center">
          <h2 id="education-heading" className="font-mono font-medium text-lg tracking-tight text-foreground/90">
            Education
          </h2>
        </div>
      </div>

      {/* Education Content */}
      <div className="px-4 sm:px-6 py-5 border-b border-border/40 pb-10">
        <div className="flex flex-col relative" role="list">
          {education.map((edu, idx) => (
            <article
              key={idx}
              role="listitem"
              itemScope
              itemType="https://schema.org/EducationalOccupationalCredential"
              className="flex gap-4 sm:gap-5 relative group pb-8 last:pb-1"
              onMouseEnter={playHover}
            >
              {/* Timeline Connector & Badge Container */}
              <div className="flex flex-col items-center flex-shrink-0 relative" aria-hidden="true">
                {renderTimelineLogo(
                  edu.logo,
                  <GraduationCap className="w-4 h-4 text-emerald-500" />
                )}

                {/* Seamless Continuous Line */}
                {idx !== education.length - 1 && (
                  <div className="w-[1.5px] bg-gradient-to-b from-border via-border/60 to-border/30 flex-1 my-1" />
                )}
              </div>

              {/* Content Block */}
              <div className="flex flex-col pt-0.5 w-full pb-1">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 sm:gap-0">
                  <h3 itemProp="credentialCategory" className="font-bold text-[16.5px] tracking-tight text-foreground group-hover:text-primary transition-colors">
                    {edu.degree}
                  </h3>
                  <time className="text-muted-foreground/80 font-mono text-xs tracking-tight">
                    {edu.period}
                  </time>
                </div>

                <div className="flex items-center gap-2 mt-0.5">
                  <span itemProp="recognizedBy" className="text-foreground/80 text-[14px] font-medium">
                    {edu.institution}
                  </span>
                </div>

                {edu.description && (
                  <p itemProp="description" className="mt-2 text-[14px] leading-relaxed text-muted-foreground/90 max-w-lg">
                    {edu.description}
                  </p>
                )}

                {edu.highlights && edu.highlights.length > 0 && (
                  <ul aria-label={`Coursework highlights for ${edu.degree}`} className="flex flex-wrap gap-1.5 mt-3 list-none p-0">
                    {edu.highlights.map((item) => (
                      <li
                        key={item}
                        className="bg-muted/40 hover:bg-muted/70 text-foreground/80 px-2.5 py-0.5 rounded-md border border-border/40 text-[12px] font-medium transition-colors cursor-default"
                        onMouseEnter={playHover}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
