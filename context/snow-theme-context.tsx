"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type SnowIntensity = "calm" | "steady" | "flurry";

interface SnowThemeState {
  enabled: boolean;
  intensity: SnowIntensity;
}

interface SnowThemeContextValue {
  snowEnabled: boolean;
  snowIntensity: SnowIntensity;
  meltEpoch: number;
  gustEpoch: number;
  setSnowEnabled: (enabled: boolean) => void;
  toggleSnow: () => void;
  setSnowIntensity: (intensity: SnowIntensity) => void;
  triggerMelt: () => void;
  triggerGust: () => void;
}

const DEFAULT_STATE: SnowThemeState = {
  enabled: true,
  intensity: "steady",
};

const ENABLED_STORAGE_KEY = "portfolio-snow-enabled";
const INTENSITY_STORAGE_KEY = "portfolio-snow-intensity";
const MELT_STORAGE_KEY = "portfolio-snow-melt-epoch";
const GUST_STORAGE_KEY = "portfolio-snow-gust-epoch";
const CHANGE_EVENT = "portfolio-snow-theme-change";

let cachedRawEnabled: string | null = null;
let cachedRawIntensity: string | null = null;
let cachedRawMelt: string | null = null;
let cachedRawGust: string | null = null;
let cachedSnapshot = {
  enabled: DEFAULT_STATE.enabled,
  intensity: DEFAULT_STATE.intensity,
  meltEpoch: 0,
  gustEpoch: 0,
};

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot() {
  try {
    const rawEnabled = window.localStorage.getItem(ENABLED_STORAGE_KEY);
    const rawIntensity = window.localStorage.getItem(INTENSITY_STORAGE_KEY);
    const rawMelt = window.sessionStorage.getItem(MELT_STORAGE_KEY);
    const rawGust = window.sessionStorage.getItem(GUST_STORAGE_KEY);

    if (
      rawEnabled === cachedRawEnabled &&
      rawIntensity === cachedRawIntensity &&
      rawMelt === cachedRawMelt &&
      rawGust === cachedRawGust
    ) {
      return cachedSnapshot;
    }

    cachedRawEnabled = rawEnabled;
    cachedRawIntensity = rawIntensity;
    cachedRawMelt = rawMelt;
    cachedRawGust = rawGust;

    const enabled = rawEnabled === null ? DEFAULT_STATE.enabled : rawEnabled === "true";
    const intensity: SnowIntensity =
      rawIntensity === "calm" || rawIntensity === "steady" || rawIntensity === "flurry"
        ? rawIntensity
        : DEFAULT_STATE.intensity;
    const meltEpoch = rawMelt ? Number.parseInt(rawMelt, 10) || 0 : 0;
    const gustEpoch = rawGust ? Number.parseInt(rawGust, 10) || 0 : 0;

    cachedSnapshot = { enabled, intensity, meltEpoch, gustEpoch };
    return cachedSnapshot;
  } catch {
    return cachedSnapshot;
  }
}

const SERVER_SNAPSHOT = {
  enabled: DEFAULT_STATE.enabled,
  intensity: DEFAULT_STATE.intensity,
  meltEpoch: 0,
  gustEpoch: 0,
};

function getServerSnapshot() {
  return SERVER_SNAPSHOT;
}

const SnowThemeContext = createContext<SnowThemeContextValue>({
  snowEnabled: DEFAULT_STATE.enabled,
  snowIntensity: DEFAULT_STATE.intensity,
  meltEpoch: 0,
  gustEpoch: 0,
  setSnowEnabled: () => {},
  toggleSnow: () => {},
  setSnowIntensity: () => {},
  triggerMelt: () => {},
  triggerGust: () => {},
});

/**
 * Provides persistent Winter/Snow Theme state (enabled, intensity, and melt reset)
 * synchronized with `data-snow-theme` on the root HTML element.
 */
export function SnowThemeProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    const root = document.documentElement;
    if (snapshot.enabled) {
      root.setAttribute("data-snow-theme", "true");
    } else {
      root.removeAttribute("data-snow-theme");
    }
  }, [snapshot.enabled]);

  const setSnowEnabled = useCallback((enabled: boolean) => {
    try {
      window.localStorage.setItem(ENABLED_STORAGE_KEY, String(enabled));
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleSnow = useCallback(() => {
    const current = getSnapshot();
    setSnowEnabled(!current.enabled);
  }, [setSnowEnabled]);

  const setSnowIntensity = useCallback((intensity: SnowIntensity) => {
    try {
      window.localStorage.setItem(INTENSITY_STORAGE_KEY, intensity);
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const triggerMelt = useCallback(() => {
    try {
      const current = getSnapshot();
      window.sessionStorage.setItem(
        MELT_STORAGE_KEY,
        String(current.meltEpoch + 1)
      );
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const triggerGust = useCallback(() => {
    try {
      const current = getSnapshot();
      window.sessionStorage.setItem(
        GUST_STORAGE_KEY,
        String(current.gustEpoch + 1)
      );
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <SnowThemeContext.Provider
      value={{
        snowEnabled: snapshot.enabled,
        snowIntensity: snapshot.intensity,
        meltEpoch: snapshot.meltEpoch,
        gustEpoch: snapshot.gustEpoch,
        setSnowEnabled,
        toggleSnow,
        setSnowIntensity,
        triggerMelt,
        triggerGust,
      }}
    >
      {children}
    </SnowThemeContext.Provider>
  );
}

export function useSnowTheme() {
  return useContext(SnowThemeContext);
}
