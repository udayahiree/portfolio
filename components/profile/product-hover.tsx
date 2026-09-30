"use client";

import { useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { useUiSounds } from "@/hooks/use-ui-sounds";

interface ProductHoverProps {
  icon: React.ReactNode;
  name: string;
  url: string;
  imageUrl: string;
}

export function ProductHover({ icon, name, url, imageUrl }: ProductHoverProps) {
  const tooltipRef = useRef<HTMLDivElement>(null);
  const { playHover, playClick } = useUiSounds();

  const handleMouseEnter = () => {
    playHover();
    if (tooltipRef.current) {
      gsap.killTweensOf(tooltipRef.current);
      gsap.set(tooltipRef.current, { display: "block" });
      gsap.fromTo(
        tooltipRef.current,
        { opacity: 0, y: 12, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
          ease: "expo.out",
        }
      );
    }
  };

  const handleMouseLeave = () => {
    if (tooltipRef.current) {
      gsap.killTweensOf(tooltipRef.current);
      gsap.to(tooltipRef.current, {
        opacity: 0,
        y: 8,
        scale: 0.96,
        duration: 0.2,
        ease: "power2.inOut",
        onComplete: () => {
          if (tooltipRef.current) {
            gsap.set(tooltipRef.current, { display: "none" });
          }
        },
      });
    }
  };

  return (
    <div 
      className="relative flex items-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <a 
        href={url}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
        onClick={playClick}
      >
        <div className="w-[18px] h-[18px] flex items-center justify-center [&>svg]:w-full [&>svg]:h-full">
          {icon}
        </div>
        <span className="text-foreground/80 font-medium">{name}</span>
      </a>

      <div className="absolute bottom-full left-1/2 -translate-x-1/2 z-50 pointer-events-none">
        <div 
          ref={tooltipRef}
          className="mb-3 w-52 md:w-60 hidden rounded-xl overflow-hidden border border-border/60 shadow-xl bg-background"
        >
          <div className="relative aspect-video w-full bg-muted">
            <Image 
              src={imageUrl} 
              alt={`${name} preview`} 
              fill 
              className="object-cover"
              sizes="(max-width: 768px) 208px, 240px"
            />
          </div>
          <div className="p-2.5 bg-background/95 backdrop-blur">
            <p className="text-sm font-semibold text-foreground">{name}</p>
            <p className="text-xs text-muted-foreground truncate">{url.replace("https://", "")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
