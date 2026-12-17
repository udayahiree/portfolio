"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { portfolioData } from "@/config/portfolio-data";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { ThemeToggle } from "../common/theme-toggle";
import { SoundToggle } from "../common/sound-toggle";
import { LayoutToggle } from "../common/layout-toggle";
import { SnowControl } from "../common/snow-toggle";
import { toast } from "@/components/ui/toast";
import India from "../svgs/india";
import { Verified } from "../svgs/verified";
import { useUiSounds } from "@/hooks/use-ui-sounds";
import { usePortfolioLayout } from "@/context/layout-context";

export function TopUtilityBar() {
  const { socials } = portfolioData;
  const { playHover, playClick } = useUiSounds();

  return (
    <div className="w-full flex items-center justify-between px-4 sm:px-6 pt-5 pb-3">
      <a
        href={socials.github}
        target="_blank"
        rel="noreferrer"
        onMouseEnter={playHover}
        onClick={playClick}
        aria-label="GitHub Profile @udayahiree"
        className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors cursor-pointer group text-xs font-mono"
      >
        <span className="opacity-60 group-hover:opacity-100 transition-opacity">
          @
        </span>
        <span className="font-medium">udayahiree</span>
        <Verified className="w-3.5 h-3.5 shrink-0" />
      </a>

      <div className="flex items-center gap-0.5 sm:gap-1">
        <SnowControl />
        <LayoutToggle />
        <SoundToggle />
        <ThemeToggle />
      </div>
    </div>
  );
}

export function ProfileIdentityBlock({
  variant = "column",
}: {
  variant?: "column" | "sidebar";
}) {
  const { personal, socials, resume } = portfolioData;
  const { playHover, playClick } = useUiSounds();
  const [copied, setCopied] = useState(false);

  const titles = [
    "Frontend Developer",
    "Full Stack Developer",
    "Product Builder",
    "Web Designer",
  ];
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [titles.length]);

  const handleCopyEmail = () => {
    playClick();
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(socials.email);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
    toast({
      message: "Email copied to clipboard!",
      description: socials.email,
      state: "success",
    });
  };

  const inlineLinkClass =
    "text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground transition-colors cursor-pointer font-medium";

  if (variant === "sidebar") {
    return (
      <aside className="flex flex-col gap-6 md:sticky md:top-10 md:self-start">
        <div className="flex items-center gap-3">
          <div
            data-protected="true"
            onMouseEnter={playHover}
            className="relative w-11 h-11 rounded-full overflow-hidden ring-1 ring-border/70 hover:ring-primary/50 transition-[box-shadow] duration-200 shrink-0 bg-muted cursor-pointer"
          >
            <Image
              src="/profile.jpg"
              alt={personal.name}
              fill
              priority
              draggable={false}
              sizes="44px"
              className="object-cover select-none"
            />
          </div>
          <div className="min-w-0">
            <h1 className="font-semibold text-[16px] tracking-tight text-foreground flex items-center gap-1.5">
              <span>{personal.name}</span>
              <Verified className="w-4 h-4 shrink-0" />
            </h1>
            <button
              type="button"
              onMouseEnter={playHover}
              onClick={() => {
                playClick();
                setTitleIndex((prev) => (prev + 1) % titles.length);
              }}
              className="text-muted-foreground text-xs font-medium hover:text-foreground transition-colors cursor-pointer text-left"
              title="Click to cycle title"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={titleIndex}
                  initial={{ opacity: 0, y: 4, filter: "blur(2px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -4, filter: "blur(2px)" }}
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  className="inline-block"
                >
                  {titles[titleIndex]}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3.5 text-[14px] leading-relaxed text-muted-foreground">
          <p>
            I work between design and code, caring about the small details that
            make React interfaces feel fast, clear, and responsive.
          </p>
          <p>
            Currently building UI systems at{" "}
            <span className="text-foreground font-medium">Ajalkar Infotech</span>{" "}
            and maintaining{" "}
            <a
              href="https://udayui.vercel.app"
              target="_blank"
              rel="noreferrer"
              onMouseEnter={playHover}
              onClick={playClick}
              className={inlineLinkClass}
            >
              UdayUI
            </a>
            .
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <div
            className="w-4 h-4 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
            aria-hidden="true"
          >
            <India />
          </div>
          <span>{personal.location}</span>
        </div>

        <nav
          aria-label="Primary profile links"
          className="flex flex-col gap-2.5 pt-2 border-t border-border/40 text-sm"
        >
          <button
            type="button"
            onClick={handleCopyEmail}
            onMouseEnter={playHover}
            className="flex items-center justify-between text-foreground/90 hover:text-foreground transition-colors cursor-pointer group text-left active:scale-[0.98]"
          >
            <span className="underline decoration-border underline-offset-4 group-hover:decoration-foreground transition-colors truncate">
              {socials.email}
            </span>
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
            )}
          </button>

          {[
            { label: "GitHub", href: socials.github },
            { label: "LinkedIn", href: socials.linkedin },
            { label: "Resume", href: resume.docsUrl },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={playHover}
              onClick={playClick}
              className="flex items-center justify-between text-foreground/85 hover:text-foreground transition-colors group"
            >
              <span className="font-medium">{item.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
            </a>
          ))}
        </nav>
      </aside>
    );
  }

  return (
    <header role="banner" className="flex flex-col px-4 sm:px-6 pt-6 pb-8">
      {/* Compact Editorial Identity Row */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3.5">
          <div
            data-protected="true"
            onMouseEnter={playHover}
            className="relative w-12 h-12 rounded-full overflow-hidden ring-1 ring-border/70 hover:ring-primary/50 transition-[box-shadow] duration-200 shrink-0 bg-muted shadow-2xs cursor-pointer"
          >
            <Image
              src="/profile.jpg"
              alt={personal.name}
              fill
              priority
              draggable={false}
              sizes="48px"
              className="object-cover select-none"
            />
          </div>

          <div className="flex flex-col">
            <h1 className="font-semibold text-lg sm:text-[19px] tracking-tight text-foreground flex items-center gap-1.5 leading-snug">
              <span>{personal.name}</span>
              <Verified className="w-[18px] h-[18px] shrink-0" />
            </h1>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <button
                type="button"
                className="hover:text-foreground cursor-pointer select-none transition-colors text-left"
                onMouseEnter={playHover}
                onClick={() => {
                  playClick();
                  setTitleIndex((prev) => (prev + 1) % titles.length);
                }}
                title="Click to cycle title"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={titleIndex}
                    initial={{ opacity: 0, y: 4, filter: "blur(2px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -4, filter: "blur(2px)" }}
                    transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                    className="inline-block"
                  >
                    {titles[titleIndex]}
                  </motion.span>
                </AnimatePresence>
              </button>
              <span className="text-border" aria-hidden="true">
                ·
              </span>
              <address className="not-italic inline-flex items-center gap-1.5 text-xs sm:text-[13px] text-muted-foreground">
                <span
                  className="w-3.5 h-3.5 inline-flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
                  aria-hidden="true"
                >
                  <India />
                </span>
                <span>{personal.location}</span>
              </address>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Bio & Inline Links */}
      <div className="flex flex-col gap-4 text-[15px] leading-[1.68] text-muted-foreground max-w-[60ch]">
        <p>
          I work between design and code, and I care most about the small
          details that make an interface feel right. Focused on production React
          products, accessible UI primitives, and crisp micro-interactions.
        </p>

        <p>
          Currently building frontend systems at{" "}
          <span className="text-foreground font-medium">Ajalkar Infotech</span>{" "}
          and shaping{" "}
          <a
            href="https://udayui.vercel.app"
            target="_blank"
            rel="noreferrer"
            onMouseEnter={playHover}
            onClick={playClick}
            className={inlineLinkClass}
          >
            UdayUI
          </a>
          , alongside open-source tools and AI design workflows.
        </p>

        <p>
          Reach out on{" "}
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={playHover}
            onClick={playClick}
            className={inlineLinkClass}
          >
            LinkedIn
          </a>
          , email me at{" "}
          <button
            type="button"
            onClick={handleCopyEmail}
            onMouseEnter={playHover}
            className={`${inlineLinkClass} inline-flex items-center gap-1 active:scale-[0.98]`}
            title="Copy email address"
          >
            <span>{socials.email}</span>
            {copied && <Check className="w-3.5 h-3.5 text-emerald-500" />}
          </button>
          , or view my{" "}
          <a
            href={resume.docsUrl}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={playHover}
            onClick={playClick}
            className={inlineLinkClass}
          >
            Resume
          </a>
          .
        </p>

        <p className="text-sm pt-0.5">
          See more of my work on{" "}
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={playHover}
            onClick={playClick}
            className={inlineLinkClass}
          >
            GitHub
          </a>
          .
        </p>
      </div>
    </header>
  );
}

export function ProfileHeader() {
  const { layoutMode } = usePortfolioLayout();

  return (
    <>
      <TopUtilityBar />
      {layoutMode === "column" && <ProfileIdentityBlock variant="column" />}
    </>
  );
}
