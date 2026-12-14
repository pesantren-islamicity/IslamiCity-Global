import React, { createContext, useContext, useEffect, useState } from "react";

interface ThemeContextType {
  isHaramNight: boolean;
  toggleHaramNight: () => void;
  setHaramNight: (enabled: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const HARAM_NIGHT_STORAGE_KEY = "islamicity_haram_night_mode_v1";

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isHaramNight, setIsHaramNight] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem(HARAM_NIGHT_STORAGE_KEY) === "true";
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isHaramNight) {
      root.classList.add("haram-night", "dark");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("haram-night", "dark");
      root.style.colorScheme = "light";
    }
    localStorage.setItem(HARAM_NIGHT_STORAGE_KEY, String(isHaramNight));
  }, [isHaramNight]);

  const toggleHaramNight = () => setIsHaramNight((prev) => !prev);
  const setHaramNight = (enabled: boolean) => setIsHaramNight(enabled);

  return (
    <ThemeContext.Provider value={{ isHaramNight, toggleHaramNight, setHaramNight }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
};
