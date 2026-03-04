import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useColorScheme } from "react-native";
import * as SystemUI from "expo-system-ui";
import Colors from "@/constants/colors";
import { getThemeMode, saveThemeMode, type ThemeMode } from "@/lib/storage";

type AppTheme = typeof Colors.light;

type ThemeContextValue = {
  mode: ThemeMode;
  resolvedScheme: "light" | "dark";
  isDark: boolean;
  theme: AppTheme;
  setMode: (mode: ThemeMode) => Promise<void>;
  isReady: boolean;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>("system");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    getThemeMode()
      .then((savedMode) => {
        if (mounted) {
          setModeState(savedMode);
        }
      })
      .finally(() => {
        if (mounted) {
          setIsReady(true);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  const resolvedScheme = useMemo<"light" | "dark">(() => {
    if (mode === "system") {
      return systemScheme === "dark" ? "dark" : "light";
    }
    return mode;
  }, [mode, systemScheme]);

  const isDark = resolvedScheme === "dark";
  const theme = isDark ? Colors.dark : Colors.light;

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(theme.background).catch(() => undefined);
  }, [theme.background]);

  const setMode = async (nextMode: ThemeMode) => {
    setModeState(nextMode);
    await saveThemeMode(nextMode);
  };

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      resolvedScheme,
      isDark,
      theme,
      setMode,
      isReady,
    }),
    [mode, resolvedScheme, isDark, theme, isReady],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useAppTheme must be used within ThemeProvider");
  }
  return context;
}
