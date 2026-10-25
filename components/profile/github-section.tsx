"use client";

import { useTheme } from "next-themes";
import {GitHubCalendar} from "react-github-calendar";
import { portfolioData } from "@/config/portfolio-data";
import { useSyncExternalStore } from "react";
import { Github } from "../svgs/github";

const emptySubscribe = () => () => {};

export function GithubSection() {
  const { theme, systemTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const currentTheme = theme === "system" ? systemTheme : theme;
  const username = portfolioData.socials.github.split("/").pop() || "udayahire2";

  return (
    <section className="px-4 sm:px-6 py-6 sm:py-8 border-b border-border/40 relative">
      <div className="flex items-center gap-2 mb-6">
        <h2 className="font-semibold text-lg flex items-center gap-2">
          <Github  />
          GitHub Contributions
        </h2>
      </div>
      
      <div className="w-full flex justify-center sm:justify-start overflow-hidden py-4 px-2 bg-muted/30 rounded-xl border border-border/50">
        {mounted ? (
          <GitHubCalendar 
            username={username} 
            colorScheme={currentTheme === "dark" ? "dark" : "light"}
            blockSize={12}
            blockMargin={4}
            blockRadius={3}
            fontSize={12}
            theme={{
              light: [
                "var(--muted)",
                "#9be9a8",
                "#40c463",
                "#30a14e",
                "#216e39",
              ],
              dark: [
                "var(--muted)",
                "#0e4429",
                "#006d32",
                "#26a641",
                "#39d353",
              ],
            }}
          />
        ) : (
          <div className="h-[120px] w-full animate-pulse bg-muted/50 rounded-lg"></div>
        )}
      </div>
    </section>
  );
}
