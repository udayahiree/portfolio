"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const tabs = [
  { label: "Posts", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "About", href: "/about" },
];

export function ProfileTabs() {
  const pathname = usePathname();

  return (
    <div className="flex border-b border-border/40 overflow-x-auto scrollbar-hide">
      {tabs.map((tab) => {
        const isActive = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className="relative flex-1 min-w-fit px-6 py-4 flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
          >
            <span className={cn(
              "font-medium text-[15px]",
              isActive ? "text-foreground font-bold" : "text-neutral-500"
            )}>
              {tab.label}
            </span>
            {isActive && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary rounded-t-full" />
            )}
          </Link>
        );
      })}
    </div>
  );
}
