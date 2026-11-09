"use client";

import * as React from "react";
import { Volume, VolumeOff } from "kubai-icons-react";
import { useSoundMuted, setSoundMuted } from "@/components/ui/sound";
import { useUiSounds } from "@/hooks/use-ui-sounds";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { toast } from "@/components/ui/toast";

interface SoundToggleProps {
  className?: string;
}

export function SoundToggle({ className }: SoundToggleProps) {
  const isMuted = useSoundMuted();
  const { playHover, playClick } = useUiSounds();

  const handleToggle = () => {
    const nextMuted = !isMuted;
    setSoundMuted(nextMuted);
    if (!nextMuted) {
      setTimeout(() => playClick(), 10);
      toast({
        message: "Sound effects enabled",
        state: "info",
      });
    } else {
      toast({
        message: "Sound effects muted",
        state: "warning",
      });
    }
  };

  return (
    <TooltipProvider delay={200}>
      <Tooltip>
        <TooltipTrigger
          render={
            <button
              type="button"
              className={
                className ||
                "flex items-center justify-center p-2 rounded-xl [corner-shape:squircle] transition-colors hover:bg-muted text-foreground cursor-pointer"
              }
              onMouseEnter={playHover}
              onClick={handleToggle}
              aria-label={isMuted ? "Unmute interface sound effects" : "Mute interface sound effects"}
              aria-pressed={!isMuted}
            >
              {isMuted ? (
                <VolumeOff size={20} className="text-muted-foreground transition-all" />
              ) : (
                <Volume size={20} className="text-foreground transition-all" />
              )}
            </button>
          }
        />
        <TooltipContent sideOffset={8}>
          {isMuted ? "Sound: Off (Click to enable)" : "Sound: On (Click to mute)"}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
