import React, { useEffect, useMemo, useRef } from "react";
import {
  Animated,
  Easing,
  Platform,
  SafeAreaView,
  ScrollView,
  type ScrollViewProps,
  StyleSheet,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { getSleepAidGradient } from "@/components/sleep-aid/theme";
import { useAppTheme } from "@/lib/theme-context";

type SleepAidScaffoldProps = {
  children: React.ReactNode;
  scroll?: boolean;
  contentContainerStyle?: ScrollViewProps["contentContainerStyle"];
};

export function SleepAidScaffold({ children, scroll = true, contentContainerStyle }: SleepAidScaffoldProps) {
  const { theme, isDark } = useAppTheme();
  const fade = useRef(new Animated.Value(0)).current;
  const gradient = getSleepAidGradient(isDark, theme.background);

  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 420,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [fade]);

  const body = useMemo(() => {
    if (!scroll) {
      return <View style={styles.staticBody}>{children}</View>;
    }

    return (
      <ScrollView
        contentContainerStyle={[styles.content, contentContainerStyle]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    );
  }, [children, scroll, contentContainerStyle]);

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <StatusBar style={isDark ? "light" : "dark"} />
      <View style={[styles.topGuard, { backgroundColor: gradient[0] }]} />
      <LinearGradient colors={gradient} style={styles.background} />
      <SafeAreaView style={[styles.safeArea, { backgroundColor: "transparent" }]}>
        <Animated.View style={[styles.animatedLayer, { opacity: fade }]}>{body}</Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  topGuard: {
    ...StyleSheet.absoluteFillObject,
    bottom: undefined,
    height: Platform.OS === "android" ? 64 : 88,
  },
  background: {
    ...StyleSheet.absoluteFillObject,
  },
  safeArea: {
    flex: 1,
    backgroundColor: "transparent",
  },
  animatedLayer: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 44,
    gap: 12,
  },
  staticBody: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 30,
    gap: 12,
  },
});
