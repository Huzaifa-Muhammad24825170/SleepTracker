import React from "react";
import { StyleSheet, Text, type StyleProp, type TextStyle } from "react-native";
import { useAppTheme } from "@/lib/theme-context";

type SleepAidTextProps = {
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
};

export function SleepAidHeading({ children, style }: SleepAidTextProps) {
  const { theme } = useAppTheme();
  return <Text style={[styles.heading, { color: theme.text }, style]}>{children}</Text>;
}

export function SleepAidSubheading({ children, style }: SleepAidTextProps) {
  const { theme } = useAppTheme();
  return <Text style={[styles.subheading, { color: theme.text }, style]}>{children}</Text>;
}

export function SleepAidBody({ children, style }: SleepAidTextProps) {
  const { theme } = useAppTheme();
  return <Text style={[styles.body, { color: theme.textSecondary }, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  heading: {
    fontFamily: "Nunito_800ExtraBold",
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: 0.2,
  },
  subheading: {
    fontFamily: "Nunito_700Bold",
    fontSize: 16,
    lineHeight: 22,
  },
  body: {
    fontFamily: "Nunito_400Regular",
    fontSize: 14.5,
    lineHeight: 21,
  },
});
