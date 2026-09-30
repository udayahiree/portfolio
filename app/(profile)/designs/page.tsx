"use client";

import { portfolioData } from "@/config/portfolio-data";
import { Link2, Download } from "reicon-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useUiSounds } from "@/hooks/use-ui-sounds";

export default function FigmaDesignsPage() {
  const { figmaDesigns } = portfolioData;
  const { playHover, playClick } = useUiSounds();

  return (
    <section aria-labelledby="designs-heading" className="flex flex-col w-full">
      {/* Sticky Header */}
      <div className="sticky top-0 z-20 scroll-mt-14">
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
        <div className="relative px-4 sm:px-6 py-4 flex items-center">
          <h2 id="designs-heading" className="font-mono font-medium text-lg tracking-tight text-foreground/90">
            Figma Designs
          </h2>
        </div>
      </div>

      <div className="px-4 sm:px-6 py-5 pb-16">
        <div className="flex flex-col gap-10">
          {figmaDesigns?.map((design) => (
            <article 
              key={design.id} 
              className="flex flex-col w-full group relative"
              onMouseEnter={playHover}
            >
              {/* Design Details Block */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <h3 className="font-bold text-[18px] tracking-tight text-foreground group-hover:text-primary transition-colors">
                  {design.title}
                </h3>
                
                <div className="flex items-center gap-3 flex-wrap">
                  {design.liveUrl && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 text-xs font-semibold gap-1.5 rounded-full"
                      render={<a href={design.liveUrl} target="_blank" rel="noreferrer" aria-label={`View live preview for ${design.title}`} />}
                      onClick={(e) => {
                        e.stopPropagation();
                        playClick();
                      }}
                      onMouseEnter={playHover}
                    >
                      <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Live Preview</span>
                    </Button>
                  )}
                  {design.downloadUrl && (
                    <Button
                      variant="secondary"
                      size="sm"
                      className="h-8 text-xs font-medium gap-1.5 rounded-full"
                      render={<a href={design.downloadUrl} target="_blank" rel="noreferrer" download aria-label={`Download file for ${design.title}`} />}
                      onClick={(e) => {
                        e.stopPropagation();
                        playClick();
                      }}
                      onMouseEnter={playHover}
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download File</span>
                    </Button>
                  )}
                </div>
              </div>

              {/* Design Image Block */}
              <div className="relative w-full aspect-[16/10] md:aspect-[16/9] lg:aspect-[21/9] rounded-2xl overflow-hidden border border-border/40 bg-muted/20">
                <Image
                  src={design.imageUrl}
                  alt={design.title}
                  fill
                  className="object-cover object-top hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1000px"
                />
                
                {/* Subtle overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/10 to-transparent pointer-events-none" />
              </div>
            </article>
          ))}

          {(!figmaDesigns || figmaDesigns.length === 0) && (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground border border-dashed border-border/40 rounded-2xl">
              <span className="font-mono text-sm">No designs showcased yet.</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
