import React from "react";
import { Stack } from "expo-router";
import { useAppTheme } from "@/lib/theme-context";

export default function EducationLayout() {
  const { theme, isDark } = useAppTheme();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: theme.background },
        headerTintColor: theme.text,
        headerTitleStyle: { color: theme.text, fontFamily: "Nunito_700Bold" },
        contentStyle: { backgroundColor: theme.background },
        statusBarStyle: isDark ? "light" : "dark",
      }}
    >
      <Stack.Screen name="[id]" options={{ title: "Education" }} />
    </Stack>
  );
}
