"use client";

import * as React from "react";
import { Moon, Sun } from "kubai-icons-react";
import { useTheme } from "next-themes";
import { useUiSounds } from "@/hooks/use-ui-sounds";

import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();
  const { playHover, playClick } = useUiSounds();

  return (
    <TooltipProvider delay={200}>
      <Tooltip>
        <TooltipTrigger render={
          <button
            className="flex items-center justify-center p-2 rounded-xl [corner-shape:squircle] transition-colors hover:bg-muted text-foreground cursor-pointer"
            onMouseEnter={playHover}
            onClick={() => {
              playClick();
              setTheme(theme === "light" ? "dark" : "light");
            }}
            aria-label="Toggle theme"
          >
            <Sun size={20} className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:hidden" />
            <Moon size={20} className="h-5 w-5 hidden dark:block transition-all" />
          </button>
        } />
        <TooltipContent sideOffset={8}>
          Toggle Theme
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
