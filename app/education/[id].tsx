import React, { useMemo } from "react";
import { View, Text, StyleSheet, ScrollView, Platform, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, router, type Href } from "expo-router";
import { useAppTheme } from "@/lib/theme-context";
import { EDUCATION_TOPICS } from "@/lib/education/topics";

function BulletList({ points, color }: { points: string[]; color: string }) {
  return (
    <View style={styles.listWrap}>
      {points.map((point, index) => (
        <View key={`${index}-${point.slice(0, 24)}`} style={styles.listRow}>
          <Text style={[styles.bullet, { color }]}>•</Text>
          <Text style={[styles.listText, { color }]}>{point}</Text>
        </View>
      ))}
    </View>
  );
}

export default function EducationTopicScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();

  const topic = useMemo(() => EDUCATION_TOPICS.find((item) => item.id === id), [id]);
  const webTopInset = Platform.OS === "web" ? 67 : 0;

  if (!topic) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.background }]}> 
        <Ionicons name="alert-circle-outline" size={28} color={theme.textMuted} />
        <Text style={[styles.emptyTitle, { color: theme.text, fontFamily: "Nunito_700Bold" }]}>Topic not found</Text>
        <Pressable onPress={() => router.replace("/(tabs)/education" as Href)} style={[styles.backBtn, { backgroundColor: theme.primary }]}> 
          <Text style={[styles.backText, { fontFamily: "Nunito_700Bold" }]}>Back to Education</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}> 
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + webTopInset + 10, paddingBottom: 90 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.headerCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}> 
          <View style={[styles.iconWrap, { backgroundColor: theme.primary + "1F" }]}> 
            <Ionicons name={topic.icon as any} size={20} color={theme.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.title, { color: theme.text, fontFamily: "Nunito_800ExtraBold" }]}>{topic.title}</Text>
            <Text style={[styles.description, { color: theme.textSecondary, fontFamily: "Nunito_400Regular" }]}>
              {topic.description}
            </Text>
          </View>
        </View>

        {topic.sections.map((section) => (
          <View key={section.title} style={[styles.sectionCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}> 
            <Text style={[styles.sectionTitle, { color: theme.text, fontFamily: "Nunito_700Bold" }]}>{section.title}</Text>
            <BulletList points={section.points} color={theme.textSecondary} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 20 },
  headerCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 22, lineHeight: 31 },
  description: { fontSize: 14, lineHeight: 20, marginTop: 2 },
  sectionCard: { borderRadius: 16, borderWidth: 1, padding: 14, marginBottom: 10 },
  sectionTitle: { fontSize: 16, marginBottom: 8 },
  listWrap: { gap: 8 },
  listRow: { flexDirection: "row", gap: 8 },
  bullet: { fontSize: 16, lineHeight: 20 },
  listText: { flex: 1, fontSize: 14, lineHeight: 21 },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 24, gap: 10 },
  emptyTitle: { fontSize: 17 },
  backBtn: { marginTop: 6, borderRadius: 22, paddingHorizontal: 18, paddingVertical: 11 },
  backText: { color: "#FFFFFF", fontSize: 14 },
});
