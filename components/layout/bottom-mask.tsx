"use client";

import { useEffect, useState } from "react";

export function BottomMask() {
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("footer") || document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterVisible(entry.isIntersecting);
      },
      {
        root: null,
        // Trigger slightly before footer enters to ensure a buttery smooth transition
        rootMargin: "0px 0px -40px 0px",
        threshold: 0.05,
      }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed bottom-0 inset-x-0 h-16 sm:h-24 pointer-events-none z-30 bg-gradient-to-t from-background via-background/70 to-transparent backdrop-blur-[8px] [mask-image:linear-gradient(to_top,black_30%,transparent_100%)] transition-all duration-500 ease-out ${
        isFooterVisible ? "opacity-0 translate-y-3 pointer-events-none" : "opacity-100 translate-y-0"
      }`}
      aria-hidden="true"
    />
  );
}
