import { ReactNode } from "react";
interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex justify-center w-full min-h-screen bg-background text-foreground relative selection:bg-primary/20">
      
      {/* Aesthetic Dotted Matrix Background */}
      <div className="fixed inset-0 z-0 pointer-events-none flex justify-center transform-gpu">
        {/* The dot pattern */}
        <div 
          className="absolute inset-0 opacity-[0.15] dark:opacity-[0.25]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0)`,
            backgroundSize: `24px 24px`
          }}
        />
        {/* Radial mask to fade the dots away at the edges/bottom */}
        <div className="absolute inset-0 bg-background [mask-image:radial-gradient(ellipse_60%_80%_at_50%_0%,transparent_0%,black_100%)]" />
      </div>

      {/* Main Content Area */}
      <div className="flex w-full max-w-2xl relative z-10">
        <main className="flex-1 min-w-0 sm:border-x border-border/40 min-h-screen flex flex-col bg-background/40">
          {children}
        </main>
      </div>
    </div>
  );
}
