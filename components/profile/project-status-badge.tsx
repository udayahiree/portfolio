import { cn } from "@/lib/utils";

export type ProjectStatus = "working" | "complete";

interface ProjectStatusBadgeProps {
  status: ProjectStatus;
  className?: string;
  size?: "sm" | "md";
}

export function ProjectStatusBadge({
  status,
  className,
  size = "sm",
}: ProjectStatusBadgeProps) {
  const isWorking = status === "working";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-mono font-medium tracking-tight transition-colors shrink-0",
        size === "sm"
          ? "px-2 py-0.5 text-[11px]"
          : "px-2.5 py-1 text-[12px]",
        isWorking
          ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/25"
          : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25",
        className
      )}
    >
      <span className="capitalize">{status}</span>
    </span>
  );
}
