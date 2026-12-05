"use client";

import { useState } from "react";
import { ProfileIdentityBlock } from "@/components/profile/profile-header";
import { ExperienceSection } from "@/components/profile/experience-section";
import { ProjectsSection } from "@/components/profile/projects-section";
import { EducationSection } from "@/components/profile/education-section";
import { SkillsSection } from "@/components/profile/skills-section";
import { Footer } from "@/components/layout/footer";
import { usePortfolioLayout } from "@/context/layout-context";
import { useUiSounds } from "@/hooks/use-ui-sounds";

export default function SinglePagePortfolio() {
  const { layoutMode } = usePortfolioLayout();
  const { playHover, playClick } = useUiSounds();
  const [sidebarTab, setSidebarTab] = useState<"projects" | "background">(
    "projects"
  );

  if (layoutMode === "sidebar") {
    return (
      <div className="flex flex-col w-full flex-1">
        {/* Mobile fallback uses column identity, desktop uses split 2-column grid */}
        <div className="md:hidden">
          <ProfileIdentityBlock variant="column" />
          <ProjectsSection />
          <ExperienceSection />
          <EducationSection />
          <SkillsSection />
        </div>

        <div className="hidden md:grid md:grid-cols-[260px_1fr] md:gap-12 lg:gap-14 px-6 pt-6 pb-10">
          <ProfileIdentityBlock variant="sidebar" />

          <div className="flex flex-col min-w-0">
            {/* Tabbed Switcher matching split-sidebar reference */}
            <div
              role="tablist"
              aria-label="Portfolio sections"
              className="flex items-center gap-1.5 mb-6"
            >
              {[
                { id: "projects" as const, label: "Projects" },
                { id: "background" as const, label: "Experience & Skills" },
              ].map((tab) => {
                const active = sidebarTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onMouseEnter={playHover}
                    onClick={() => {
                      playClick();
                      setSidebarTab(tab.id);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-[background-color,color,transform] duration-150 cursor-pointer active:scale-[0.97] ${
                      active
                        ? "bg-muted text-foreground border border-border/60 shadow-2xs"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {sidebarTab === "projects" ? (
              <ProjectsSection hideHeader />
            ) : (
              <div className="flex flex-col">
                <ExperienceSection compact />
                <EducationSection compact />
                <SkillsSection compact />
              </div>
            )}
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full flex-1">
      <ProjectsSection />
      <ExperienceSection />
      <EducationSection />
      <SkillsSection />
      <Footer />
    </div>
  );
}
