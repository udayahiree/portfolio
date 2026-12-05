"use client";

import { useEffect } from "react";

/**
 * Lightweight client-side media & asset guard.
 * Deters casual right-click saving and drag-and-drop on images, SVGs,
 * and [data-protected="true"] containers while leaving text selection,
 * links, and interactive controls untouched.
 */
export function AssetGuard() {
  useEffect(() => {
    const isProtectedTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest('[data-protected="true"]') ||
          target.closest("img") ||
          target.closest("svg")
      );
    };

    const handleContextMenu = (e: MouseEvent) => {
      if (isProtectedTarget(e.target)) {
        e.preventDefault();
      }
    };

    const handleDragStart = (e: DragEvent) => {
      if (isProtectedTarget(e.target)) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("dragstart", handleDragStart);
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("dragstart", handleDragStart);
    };
  }, []);

  return null;
}
