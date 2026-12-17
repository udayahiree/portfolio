"use client";

import { Snowflake, RotateCcw, Wind } from "lucide-react";
import { useSnowTheme, type SnowIntensity } from "@/context/snow-theme-context";
import { useUiSounds } from "@/hooks/use-ui-sounds";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { toast } from "@/components/ui/toast";

const INTENSITY_OPTIONS: {
  id: SnowIntensity;
  label: string;
  flakes: string;
}[] = [
  { id: "calm", label: "Calm", flakes: "360" },
  { id: "steady", label: "Steady", flakes: "660" },
  { id: "flurry", label: "Flurry", flakes: "1020" },
];

/**
 * Header Snow Theme control styled to match the portfolio's editorial product UI:
 * squircle surfaces, hairline borders, tabular mono metadata, and tactile controls.
 */
export function SnowControl() {
  const {
    snowEnabled,
    snowIntensity,
    setSnowEnabled,
    setSnowIntensity,
    triggerMelt,
    triggerGust,
  } = useSnowTheme();
  const { playHover, playClick } = useUiSounds();

  const activeMeta =
    INTENSITY_OPTIONS.find((opt) => opt.id === snowIntensity) ??
    INTENSITY_OPTIONS[1];

  const handleToggle = (checked: boolean) => {
    playClick();
    setSnowEnabled(checked);
    toast({
      message: checked ? "Snow theme enabled" : "Snow theme paused",
      state: checked ? "info" : "warning",
    });
  };

  const handleIntensity = (next: SnowIntensity) => {
    playClick();
    if (!snowEnabled) {
      setSnowEnabled(true);
    }
    setSnowIntensity(next);
  };

  const handleMelt = () => {
    playClick();
    if (!snowEnabled) return;
    triggerMelt();
    toast({
      message: "Snowbank melted — fresh snowfall accumulating",
      state: "info",
    });
  };

  const handleGust = () => {
    playClick();
    if (!snowEnabled) {
      setSnowEnabled(true);
    }
    triggerGust();
  };

  return (
    <Popover>
      <PopoverTrigger
        type="button"
        onMouseEnter={playHover}
        onClick={playClick}
        aria-label="Snow theme controls"
        title="Snow theme controls"
        className="relative flex items-center justify-center p-2 rounded-xl [corner-shape:squircle] transition-[background-color,color,transform] duration-150 hover:bg-muted active:scale-[0.96] text-foreground cursor-pointer"
      >
        <Snowflake
          size={19}
          className={`w-[19px] h-[19px] transition-colors duration-200 ${
            snowEnabled ? "text-primary" : "text-muted-foreground"
          }`}
        />
        {snowEnabled && (
          <span
            aria-hidden="true"
            className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-primary ring-2 ring-background"
          />
        )}
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-[272px] p-0 rounded-2xl [corner-shape:squircle] border border-border/80 dark:border-white/10 bg-background/95 dark:bg-zinc-950/95 backdrop-blur-xl shadow-xl dark:shadow-[0_16px_36px_rgba(0,0,0,0.6)] [&_[data-slot=popover-viewport]]:p-3.5 [&_[data-slot=popover-viewport]]:[--viewport-inline-padding:--spacing(3.5)]"
      >
        <div className="flex flex-col gap-3">
          {/* Header Row */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-lg bg-muted/70 border border-border/60 dark:border-white/10 flex items-center justify-center shrink-0">
                <Snowflake
                  className={`w-3.5 h-3.5 transition-colors ${
                    snowEnabled ? "text-primary" : "text-muted-foreground"
                  }`}
                />
              </div>
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="text-[13px] font-semibold tracking-tight text-foreground whitespace-nowrap">
                  Snow Theme
                </span>
                <span className="text-[10px] font-mono text-muted-foreground bg-muted/60 border border-border/50 px-1.5 py-0.5 rounded-md leading-none shrink-0">
                  WebGL
                </span>
              </div>
            </div>
            <Switch
              checked={snowEnabled}
              onCheckedChange={handleToggle}
              aria-label="Toggle WebGL snow theme"
            />
          </div>

          {/* Density Segmented Switcher */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-muted-foreground">
                Snowfall density
              </span>
              <span className="text-[10px] font-mono tabular-nums text-muted-foreground/80">
                {snowEnabled ? `${activeMeta.flakes} flakes` : "Paused"}
              </span>
            </div>

            <div
              role="group"
              aria-label="Snowfall intensity"
              className={`grid grid-cols-3 gap-0.5 p-0.5 rounded-lg bg-muted/50 border border-border/50 transition-opacity ${
                snowEnabled ? "opacity-100" : "opacity-50"
              }`}
            >
              {INTENSITY_OPTIONS.map((opt) => {
                const active = snowIntensity === opt.id && snowEnabled;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onMouseEnter={playHover}
                    onClick={() => handleIntensity(opt.id)}
                    aria-pressed={active}
                    className={`py-1 px-2 rounded-md text-[11px] font-medium transition-[background-color,color,transform] duration-150 cursor-pointer active:scale-[0.97] ${
                      active
                        ? "bg-background text-foreground shadow-2xs border border-border/60 dark:border-white/10"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Physics Controls Footer */}
          <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-border/40">
            <span className="text-[11px] text-muted-foreground whitespace-nowrap">
              Sweep bottom drift
            </span>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onMouseEnter={playHover}
                onClick={handleGust}
                title="Trigger alpine wind gust"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium bg-muted/50 hover:bg-muted text-foreground/90 hover:text-foreground border border-border/50 dark:border-white/10 transition-colors cursor-pointer active:scale-[0.97]"
              >
                <Wind className="w-3 h-3 text-primary" />
                <span>Gust</span>
              </button>
              <button
                type="button"
                disabled={!snowEnabled}
                onMouseEnter={playHover}
                onClick={handleMelt}
                title="Melt accumulated snowbank"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium bg-muted/50 hover:bg-muted text-foreground/90 hover:text-foreground border border-border/50 dark:border-white/10 transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed active:scale-[0.97]"
              >
                <RotateCcw className="w-3 h-3 text-muted-foreground" />
                <span>Melt</span>
              </button>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

/**
 * Compact one-click Snow Theme toggle for the floating bottom dock.
 */
export function SnowDockToggle() {
  const { snowEnabled, toggleSnow } = useSnowTheme();
  const { playHover, playClick } = useUiSounds();

  return (
    <TooltipProvider delay={200}>
      <Tooltip>
        <TooltipTrigger
          render={
            <button
              type="button"
              onMouseEnter={playHover}
              onClick={() => {
                playClick();
                const next = !snowEnabled;
                toggleSnow();
                toast({
                  message: next ? "Snow theme enabled" : "Snow theme paused",
                  state: next ? "info" : "warning",
                });
              }}
              aria-label={
                snowEnabled ? "Disable snow theme" : "Enable snow theme"
              }
              aria-pressed={snowEnabled}
              className="flex items-center justify-center p-2 rounded-xl [corner-shape:squircle] transition-colors hover:bg-muted text-foreground cursor-pointer"
            >
              <Snowflake
                size={18}
                className={`w-[18px] h-[18px] transition-colors ${
                  snowEnabled ? "text-primary" : "text-muted-foreground"
                }`}
              />
            </button>
          }
        />
        <TooltipContent sideOffset={8}>
          {snowEnabled ? "Snow Theme: On" : "Snow Theme: Off"}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
