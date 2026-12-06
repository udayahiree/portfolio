"use client";

import { Briefcase } from "lucide-react";
import { portfolioData } from "@/config/portfolio-data";
import { useUiSounds } from "@/hooks/use-ui-sounds";
import { AjalkarInfoLogo } from "@/components/svgs/ajalkar";

export function ExperienceSection({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { experiences } = portfolioData;
  const { playHover } = useUiSounds();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className={`flex flex-col w-full border-t border-border/40 ${
        compact ? "py-6" : "px-4 sm:px-6 py-8"
      }`}
    >
      <div className="mb-5">
        <h2
          id="experience-heading"
          className="font-semibold text-[15px] tracking-tight text-foreground"
        >
          Experience
        </h2>
      </div>

      <ul className="flex flex-col gap-6 list-none p-0 m-0">
        {experiences.map((exp, idx) => {
          const Logo = exp.logo || AjalkarInfoLogo;
          return (
            <li key={idx}>
              <article
                itemScope
                itemType="https://schema.org/WorkExperience"
                className="flex gap-3.5 relative group"
                onMouseEnter={playHover}
              >
              <div
                className="w-8 h-8 rounded-lg bg-muted/40 border border-border/50 flex items-center justify-center shrink-0 mt-0.5"
                aria-hidden="true"
              >
                {Logo ? (
                  <Logo className="w-5 h-auto max-h-4 object-contain" />
                ) : (
                  <Briefcase size={16} className="w-4 h-4 text-primary" />
                )}
              </div>

              <div className="flex flex-col w-full min-w-0">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5">
                  <h3
                    itemProp="roleName"
                    className="font-medium text-[15px] tracking-tight text-foreground"
                  >
                    {exp.role}
                  </h3>
                  <time className="text-muted-foreground font-mono text-xs tabular-nums">
                    {exp.period}
                  </time>
                </div>

                <span
                  itemProp="hiringOrganization"
                  className="text-muted-foreground text-xs sm:text-sm mt-0.5"
                >
                  {exp.company}
                </span>

                {exp.description && (
                  <p
                    itemProp="description"
                    className="mt-2 text-sm leading-relaxed text-muted-foreground"
                  >
                    {exp.description}
                  </p>
                )}

                <ul
                  aria-label={`Skills used at ${exp.company}`}
                  className="flex flex-wrap gap-1.5 mt-3 list-none p-0"
                >
                  {exp.skills.map((skill) => (
                    <li
                      key={skill}
                      className="bg-muted/40 hover:bg-muted/70 text-muted-foreground hover:text-foreground px-2 py-0.5 rounded-md border border-border/40 text-[11px] font-mono transition-colors cursor-default"
                      onMouseEnter={playHover}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
