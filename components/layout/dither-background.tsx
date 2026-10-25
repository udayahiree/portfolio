"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import DitherWaveBackground from "@/components/pixel-perfect/dither-wave-background";

const emptySubscribe = () => () => {};

export function DitherBackground() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = !mounted || resolvedTheme === "dark";

  // Refined product-grade colors matching light/dark mode palettes
  // In dark mode: deep zinc paper with subtle midnight navy waves
  // In light mode: crisp paper white with soft slate dither waves
  const paperColor = isDark ? "#09090b" : "#fbfbfc";
  const inkColor = isDark ? "#172338" : "#cbd5e1";

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none transition-colors duration-500 [mask-image:linear-gradient(to_bottom,black_0%,black_25%,rgba(0,0,0,0.6)_55%,rgba(0,0,0,0.15)_80%,transparent_98%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_25%,rgba(0,0,0,0.6)_55%,rgba(0,0,0,0.15)_80%,transparent_98%)]"
      aria-hidden="true"
    >
      <DitherWaveBackground
        key={isDark ? "dark" : "light"}
        color={inkColor}
        paperColor={paperColor}
        pixelSize={2.5}
        density={0.7}
        speed={0.75}
        interactive={true}
        className="w-full h-full opacity-70 dark:opacity-60 transition-opacity duration-700"
      />
      {/* Linear fade overlay ensuring seamless graduation into page content */}
      <div 
        className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-background/90" 
      />
    </div>
  );
}
