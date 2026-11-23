import { Loader2 as Loader } from "lucide-react";
import type React from "react";
import { cn } from "@/lib/utils";

export function Spinner({
  className,
  ...props
}: React.ComponentProps<typeof Loader>): React.ReactElement {
  return (
    <Loader
      aria-label="Loading"
      className={cn("animate-spin", className)}
      role="status"
      {...props}
    />
  );
}

export function StatusBadge({
  state,
  className,
}: {
  state: "loading" | "done" | string;
  className?: string;
}) {
  if (state === "done") {
    return (
      <span className={cn("inline-flex items-center justify-center size-4 text-success", className)}>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4 text-success"
        >
          <path d="m3.5 8.5 3 3 6-6" />
        </svg>
      </span>
    );
  }
  return (
    <Spinner className={cn("size-4 text-muted-foreground", className)} />
  );
}
