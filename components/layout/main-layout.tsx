import { ReactNode } from "react";
import { SpiderCorner } from "@/components/effects/spider-corner";
import { FloatingBottomDock } from "@/components/layout/floating-bottom-dock";

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex justify-center w-full min-h-screen bg-transparent text-foreground relative selection:bg-primary/20">
      {/* Outer viewport left & right linear masks */}
      <div
        className="fixed inset-y-0 left-0 w-12 sm:w-24 md:w-36 pointer-events-none z-10 bg-gradient-to-r from-background via-background/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="fixed inset-y-0 right-0 w-12 sm:w-24 md:w-36 pointer-events-none z-10 bg-gradient-to-l from-background via-background/60 to-transparent"
        aria-hidden="true"
      />

      {/* Main Content Area with left & right linear masking */}
      <div className="flex w-full max-w-2xl relative z-10">
        {/* Flanking linear masks to soften transition between side background and main content */}
        <div
          className="hidden sm:block absolute -left-12 lg:-left-20 inset-y-0 w-12 lg:w-20 pointer-events-none bg-gradient-to-l from-background via-background/50 to-transparent z-10"
          aria-hidden="true"
        />
        <div
          className="hidden sm:block absolute -right-12 lg:-right-20 inset-y-0 w-12 lg:w-20 pointer-events-none bg-gradient-to-r from-background via-background/50 to-transparent z-10"
          aria-hidden="true"
        />

        <main className="flex-1 min-w-0 min-h-screen flex flex-col bg-background relative shadow-sm">
          {/* Interactive Right-Corner Spider & Web Effect */}
          <SpiderCorner />
          {children}
        </main>
      </div>

      {/* Floating Organic Dynamic Island Bottom Dock */}
      <FloatingBottomDock />
    </div>
  );
}
