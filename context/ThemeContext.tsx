"use client";
import { createContext, type ReactNode, useContext } from "react";
import { useTheme } from "@/hooks/useTheme";
const ThemeContext = createContext<ReturnType<typeof useTheme> | null>(null);
export function ThemeProvider({ children }: { children: ReactNode }) { return <ThemeContext.Provider value={useTheme()}>{children}</ThemeContext.Provider>; }
export function useThemeContext() { const context = useContext(ThemeContext); if (!context) throw new Error("useThemeContext must be used within ThemeProvider"); return context; }
