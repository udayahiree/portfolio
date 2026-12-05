"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  useCallback,
  type ReactNode,
} from "react";

export type PortfolioLayoutMode = "column" | "sidebar";

interface LayoutContextValue {
  layoutMode: PortfolioLayoutMode;
  setLayoutMode: (mode: PortfolioLayoutMode) => void;
  toggleLayoutMode: () => void;
}

const LayoutContext = createContext<LayoutContextValue>({
  layoutMode: "column",
  setLayoutMode: () => {},
  toggleLayoutMode: () => {},
});

const STORAGE_KEY = "portfolio-layout-mode";
const CHANGE_EVENT = "portfolio-layout-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot(): PortfolioLayoutMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "sidebar" ? "sidebar" : "column";
  } catch {
    return "column";
  }
}

function getServerSnapshot(): PortfolioLayoutMode {
  return "column";
}

export function PortfolioLayoutProvider({ children }: { children: ReactNode }) {
  const layoutMode = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const setLayoutMode = useCallback((mode: PortfolioLayoutMode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const toggleLayoutMode = useCallback(() => {
    const next: PortfolioLayoutMode =
      getSnapshot() === "column" ? "sidebar" : "column";
    setLayoutMode(next);
  }, [setLayoutMode]);

  return (
    <LayoutContext.Provider value={{ layoutMode, setLayoutMode, toggleLayoutMode }}>
      {children}
    </LayoutContext.Provider>
  );
}

export function usePortfolioLayout() {
  return useContext(LayoutContext);
}
