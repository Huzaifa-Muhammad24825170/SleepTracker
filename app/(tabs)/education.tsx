import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router, type Href } from "expo-router";
import { useAppTheme } from "@/lib/theme-context";
import { loadEducationTopics } from "@/lib/education/repository";
import { type EducationTopic } from "@/lib/education/types";

export default function EducationScreen() {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [topics, setTopics] = useState<EducationTopic[]>([]);

  const webTopInset = Platform.OS === "web" ? 67 : 0;

  useEffect(() => {
    loadEducationTopics().then(setTopics);
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}> 
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + webTopInset + 16, paddingBottom: 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { color: theme.text, fontFamily: "Nunito_800ExtraBold" }]}>Education</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary, fontFamily: "Nunito_400Regular" }]}> 
          Simple sleep science lessons that explain why app habits work.
        </Text>

        {topics.map((topic) => (
          <Pressable
            key={topic.id}
            onPress={() => router.push((`/education/${topic.id}` as unknown) as Href)}
            style={[styles.topicCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
          >
            <View style={[styles.iconWrap, { backgroundColor: theme.primary + "1F" }]}> 
              <Ionicons name={topic.icon as any} size={19} color={theme.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.topicTitle, { color: theme.text, fontFamily: "Nunito_700Bold" }]}>{topic.title}</Text>
              <Text style={[styles.topicDescription, { color: theme.textSecondary, fontFamily: "Nunito_400Regular" }]}>
                {topic.description}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 20 },
  title: { fontSize: 28 },
  subtitle: { fontSize: 14, lineHeight: 20, marginTop: 4, marginBottom: 16 },
  topicCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  topicTitle: { fontSize: 15, lineHeight: 22 },
  topicDescription: { fontSize: 13, lineHeight: 19, marginTop: 1 },
});
