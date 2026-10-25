"use client";

import { portfolioData } from "@/config/portfolio-data";

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" aria-labelledby="about-heading" className="flex flex-col w-full">
      {/* Introduction / About Header */}
      <div className="sticky top-0 z-20 scroll-mt-14">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
        <div className="relative px-4 sm:px-6 py-4 flex items-center">
          <h2 id="about-heading" className="font-semibold text-lg sm:text-xl tracking-tight text-foreground">
            About Me
          </h2>
        </div>
      </div>

      {/* About Content */}
      <div className="px-4 sm:px-6 py-4 border-b border-border/40 pb-10">
        <div className="flex flex-col gap-5 text-sm sm:text-[15px] leading-relaxed text-foreground/90">
          {about.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}

          {about.highlights.map((item, idx) => (
            <article key={idx} className="flex flex-col gap-1">
              <h3 className="font-semibold text-base tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
