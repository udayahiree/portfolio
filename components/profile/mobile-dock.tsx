"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, Sun, Moon } from "reicon-react";
import Figma from "@/components/svgs/figma";
import { UdayUI } from "@/components/svgs/udayui";
import { useUiSounds } from "@/hooks/use-ui-sounds";
import { useTheme } from "next-themes";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";

export function MobileDock() {
  const pathname = usePathname();
  const { playHover, playClick } = useUiSounds();
  const { setTheme, theme } = useTheme();

  return (
    <div className="fixed bottom-6 inset-x-0 z-40 flex justify-center pointer-events-none md:hidden">
      <div className="pointer-events-auto flex items-center gap-2 p-1.5 bg-background/80 backdrop-blur-xl border border-border/60 rounded-full shadow-lg shadow-black/5 dark:shadow-white/5">
        <TooltipProvider delay={200}>
          {/* Profile / Home */}
          <Tooltip>
            <TooltipTrigger render={
              <Link 
                href="/" 
                className={`flex items-center justify-center w-10 h-10 rounded-full transition-all ${pathname === "/" ? "bg-primary text-primary-foreground" : "hover:bg-muted text-muted-foreground hover:text-foreground"}`}
                onMouseEnter={playHover}
                onClick={playClick}
                aria-label="Profile"
              />
            }>
              <User className="w-[20px] h-[20px]" />
            </TooltipTrigger>
            <TooltipContent sideOffset={8}>Profile</TooltipContent>
          </Tooltip>

          {/* Figma Designs */}
          <Tooltip>
            <TooltipTrigger render={
              <Link 
                href="/designs" 
                className={`flex items-center justify-center w-10 h-10 rounded-full transition-all ${pathname === "/designs" ? "bg-primary text-primary-foreground" : "hover:bg-muted text-muted-foreground hover:text-foreground"}`}
                onMouseEnter={playHover}
                onClick={playClick}
                aria-label="Figma Designs"
              />
            }>
              <Figma className="h-[20px] w-auto" />
            </TooltipTrigger>
            <TooltipContent sideOffset={8}>Figma Designs</TooltipContent>
          </Tooltip>

          {/* UdayUI */}
          <Tooltip>
            <TooltipTrigger render={
              <a 
                href="https://udayui.vercel.app" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full transition-all hover:bg-muted text-muted-foreground hover:text-foreground"
                onMouseEnter={playHover}
                onClick={playClick}
                aria-label="UdayUI"
              />
            }>
              <div className="w-[20px] h-[20px] flex items-center justify-center [&>svg]:w-full [&>svg]:h-full">
                <UdayUI />
              </div>
            </TooltipTrigger>
            <TooltipContent sideOffset={8}>UdayUI</TooltipContent>
          </Tooltip>

          {/* Divider */}
          <div className="w-px h-5 bg-border/60 mx-1" />

          {/* Theme Toggle */}
          <Tooltip>
            <TooltipTrigger render={
              <button
                className="flex items-center justify-center w-10 h-10 rounded-full transition-all hover:bg-muted text-foreground"
                onMouseEnter={playHover}
                onClick={() => {
                  playClick();
                  setTheme(theme === "light" ? "dark" : "light");
                }}
                aria-label="Toggle theme"
              />
            }>
              <Sun className="w-[20px] h-[20px] rotate-0 scale-100 transition-all dark:-rotate-90 dark:hidden" />
              <Moon className="w-[20px] h-[20px] hidden dark:block transition-all" />
            </TooltipTrigger>
            <TooltipContent sideOffset={8}>Toggle Theme</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );
}
