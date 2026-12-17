"use client";

import { ReactNode } from "react";
import {
  PortfolioLayoutProvider,
  usePortfolioLayout,
} from "@/context/layout-context";
import { useSnowTheme } from "@/context/snow-theme-context";
import { WebGLSnowTheme } from "@/components/effects/webgl-snow-theme";

interface MainLayoutProps {
  children: ReactNode;
}

function MainLayoutInner({ children }: MainLayoutProps) {
  const { layoutMode } = usePortfolioLayout();
  const { snowEnabled } = useSnowTheme();

  return (
    <div className="flex justify-center w-full min-h-screen bg-background text-foreground relative selection:bg-primary/15">
      {snowEnabled && (
        <div
          aria-hidden="true"
          className="snow-atmosphere-backdrop fixed inset-x-0 top-0 h-[440px] pointer-events-none z-0 transition-opacity duration-500 transform-gpu"
        />
      )}

      <WebGLSnowTheme />

      <div
        className={`flex w-full relative z-10 transition-[max-width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          layoutMode === "sidebar" ? "max-w-[980px]" : "max-w-[660px]"
        }`}
      >
        <main className="flex-1 min-w-0 min-h-screen flex flex-col bg-transparent relative">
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
