"use client";

import { GraduationCap } from "lucide-react";
import { portfolioData } from "@/config/portfolio-data";
import { useUiSounds } from "@/hooks/use-ui-sounds";

export function EducationSection({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { education } = portfolioData;
  const { playHover } = useUiSounds();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className={`flex flex-col w-full border-t border-border/40 ${
        compact ? "py-6" : "px-4 sm:px-6 py-8"
      }`}
    >
      <div className="mb-5">
        <h2
          id="education-heading"
          className="font-semibold text-[15px] tracking-tight text-foreground"
        >
          Education
        </h2>
      </div>

      <ul className="flex flex-col divide-y divide-border/35 list-none p-0 m-0">
        {education.map((edu, idx) => {
          const Logo = edu.logo;
          return (
            <li key={idx} className="py-4 first:pt-0 last:pb-0">
              <article
                itemScope
                itemType="https://schema.org/EducationalOccupationalCredential"
                className="flex gap-3.5 group"
                onMouseEnter={playHover}
              >
              <div
                className="w-8 h-8 rounded-lg bg-muted/40 border border-border/50 flex items-center justify-center shrink-0 mt-0.5"
                aria-hidden="true"
              >
                {Logo ? (
                  <Logo className="w-5 h-5 object-contain" />
                ) : (
                  <GraduationCap
                    size={16}
                    className="w-4 h-4 text-emerald-500 dark:text-emerald-400"
                  />
                )}
              </div>

              <div className="flex flex-col w-full min-w-0">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5">
                  <h3
                    itemProp="credentialCategory"
                    className="font-medium text-[15px] tracking-tight text-foreground"
                  >
                    {edu.degree}
                  </h3>
                  <time className="text-muted-foreground font-mono text-xs tabular-nums shrink-0">
                    {edu.period}
                  </time>
                </div>

                <span
                  itemProp="recognizedBy"
                  className="text-muted-foreground text-xs sm:text-sm mt-0.5"
                >
                  {edu.institution}
                </span>

                {edu.description && (
                  <p
                    itemProp="description"
                    className="mt-2 text-sm leading-relaxed text-muted-foreground"
                  >
                    {edu.description}
                  </p>
                )}
              </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
