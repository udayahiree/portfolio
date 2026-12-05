"use client";

import { ReactNode } from "react";
import {
  PortfolioLayoutProvider,
  usePortfolioLayout,
} from "@/context/layout-context";

interface MainLayoutProps {
  children: ReactNode;
}

function MainLayoutInner({ children }: MainLayoutProps) {
  const { layoutMode } = usePortfolioLayout();

  return (
    <div className="flex justify-center w-full min-h-screen bg-background text-foreground relative selection:bg-primary/15">
      <div
        className={`flex w-full relative z-10 transition-[max-width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          layoutMode === "sidebar" ? "max-w-[980px]" : "max-w-[660px]"
        }`}
      >
        <main className="flex-1 min-w-0 min-h-screen flex flex-col bg-background relative">
          {children}
        </main>
      </div>
    </div>
  );
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <PortfolioLayoutProvider>
      <MainLayoutInner>{children}</MainLayoutInner>
    </PortfolioLayoutProvider>
  );
}
