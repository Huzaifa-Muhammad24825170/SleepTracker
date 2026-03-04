import React from "react";
import { StyleSheet, View, type ViewStyle, type StyleProp } from "react-native";
import { SLEEP_AID_CARD_RADIUS } from "@/components/sleep-aid/theme";
import { useAppTheme } from "@/lib/theme-context";

type SleepAidCardProps = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export function SleepAidCard({ children, style }: SleepAidCardProps) {
  const { theme, isDark } = useAppTheme();
  return (
    <View
      style={[
        styles.card,
        {
          borderColor: theme.cardBorder,
          backgroundColor: isDark ? "rgba(26, 34, 64, 0.88)" : theme.card,
          shadowColor: theme.background,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: SLEEP_AID_CARD_RADIUS,
    padding: 18,
    gap: 10,
    shadowOpacity: 0.24,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2,
  },
});
