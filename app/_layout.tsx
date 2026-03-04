import { QueryClientProvider } from "@tanstack/react-query";
import { Stack, router } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { StatusBar } from "expo-status-bar";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { queryClient } from "@/lib/query-client";
import { SleepProvider } from "@/lib/sleep-context";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import { ThemeProvider, useAppTheme } from "@/lib/theme-context";
import { useFonts, Nunito_400Regular, Nunito_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold } from "@expo-google-fonts/nunito";

SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  const { user, isLoading } = useAuth();
  const { theme, isDark } = useAppTheme();

  useEffect(() => {
    // Wait until auth state is loaded before redirecting
    if (isLoading) return;

    if (!user) {
      // Not logged in — send to login screen
      router.replace("/login");
    } else {
      // Logged in — send to main app
      router.replace("/(tabs)");
    }
  }, [user, isLoading]);

  return (
      <>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack
        screenOptions={{
          headerBackTitle: "Back",
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.text,
          headerTitleStyle: { color: theme.text, fontFamily: "Nunito_700Bold" },
          contentStyle: { backgroundColor: theme.background },
          statusBarStyle: isDark ? "light" : "dark",
        }}
      >
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="sleep-aid" options={{ headerShown: false }} />
        <Stack.Screen name="education" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false, gestureEnabled: false }} />
        <Stack.Screen name="check-in" options={{ headerShown: false, presentation: "modal" }} />
        <Stack.Screen
          name="healthkit-sync"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
      </>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Nunito_400Regular,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <KeyboardProvider>
            <ThemeProvider>
              <AuthProvider>
                <SleepProvider>
                  <RootLayoutNav />
                </SleepProvider>
              </AuthProvider>
            </ThemeProvider>
          </KeyboardProvider>
        </GestureHandlerRootView>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
