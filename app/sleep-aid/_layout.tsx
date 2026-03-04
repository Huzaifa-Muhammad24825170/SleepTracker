import React from "react";
import { Stack } from "expo-router";
import { useAppTheme } from "@/lib/theme-context";

export default function SleepAidLayout() {
  const { theme, isDark } = useAppTheme();
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: theme.background },
        headerTintColor: theme.text,
        headerTitleStyle: { color: theme.text, fontFamily: "Nunito_700Bold" },
        contentStyle: { backgroundColor: theme.background },
        animation: "fade_from_bottom",
        statusBarStyle: isDark ? "light" : "dark",
      }}
    >
      <Stack.Screen name="wind-down" options={{ title: "Wind-down Routine" }} />
      <Stack.Screen name="audio" options={{ title: "Calming Audio" }} />
      <Stack.Screen name="breathing" options={{ title: "Guided Breathing" }} />
      <Stack.Screen name="stretching" options={{ title: "Stretching & Relax" }} />
      <Stack.Screen name="relaxation" options={{ title: "Relaxation" }} />
    </Stack>
  );
}
