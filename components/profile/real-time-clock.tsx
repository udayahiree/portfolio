"use client";

import { useSyncExternalStore } from "react";
import { Clock } from "lucide-react";

function subscribe(callback: () => void) {
  const timer = setInterval(callback, 1000);
  return () => clearInterval(timer);
}

function getSnapshot(): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(new Date());
}

function getServerSnapshot(): string | null {
  return null;
}

export function RealTimeClock() {
  const currentTime = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  return (
    <div 
      className="flex items-center gap-1.5" 
      title="Current time in Pune, India (IST)"
    >
      <Clock className="w-4 h-4 text-muted-foreground shrink-0" aria-hidden="true" />
      <time 
        className="font-medium text-foreground/80 font-mono text-[13px] tabular-nums"
        aria-live="polite"
      >
        {currentTime ? `${currentTime} IST` : "--:--:-- IST"}
      </time>
    </div>
  );
}
