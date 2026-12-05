"use client";

import { PanelLeft, PanelTop } from "lucide-react";
import { usePortfolioLayout } from "@/context/layout-context";
import { useUiSounds } from "@/hooks/use-ui-sounds";
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";

export function LayoutToggle() {
  const { layoutMode, toggleLayoutMode } = usePortfolioLayout();
  const { playHover, playClick } = useUiSounds();

  const isSidebar = layoutMode === "sidebar";

  return (
    <TooltipProvider delay={200}>
      <Tooltip>
        <TooltipTrigger
          render={
            <button
              type="button"
              onClick={() => {
                playClick();
                toggleLayoutMode();
              }}
              onMouseEnter={playHover}
              aria-label={
                isSidebar
                  ? "Switch to single-column layout"
                  : "Switch to split sidebar layout"
              }
              aria-pressed={isSidebar}
              className="hidden md:flex items-center justify-center p-2 rounded-xl [corner-shape:squircle] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-muted active:scale-[0.96] text-foreground cursor-pointer"
            >
              {isSidebar ? (
                <PanelTop size={18} className="w-[18px] h-[18px] text-foreground" />
              ) : (
                <PanelLeft size={18} className="w-[18px] h-[18px] text-muted-foreground hover:text-foreground transition-colors" />
              )}
            </button>
          }
        />
        <TooltipContent sideOffset={8}>
          {isSidebar ? "Single Column View" : "Split Sidebar View"}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
