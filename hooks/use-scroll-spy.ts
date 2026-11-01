"use client";

import { useState, useEffect, useCallback } from "react";

const SECTIONS = ["about", "experience", "projects", "education", "skills"];

export function useScrollSpy() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNearFooter, setIsNearFooter] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Scroll & footer proximity detection
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // 1. Header scroll threshold: activate dock when scrolling past header into first section
      setIsScrolled(scrollY > 240);

      // 2. Footer proximity detection: disable/hide dock when user approaches footer
      const footerEl = document.getElementById("footer");
      if (footerEl) {
        const footerRect = footerEl.getBoundingClientRect();
        // Trigger as footer enters bottom of viewport (threshold: 60px before footer top)
        const near = footerRect.top <= windowHeight - 20;
        setIsNearFooter(near);
      } else {
        // Fallback using document height
        const nearBottom = scrollY + windowHeight >= docHeight - 160;
        setIsNearFooter(nearBottom);
      }
    };

    // Initial check
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    // IntersectionObserver to detect active section
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      }
    );

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return { isScrolled, isNearFooter, activeSection, scrollToSection, scrollToTop };
}
