import React, { useState, useEffect } from "react";
import {
  View, Text, StyleSheet, ScrollView, Pressable, Switch, Alert, Platform, ActivityIndicator, Modal,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as FileSystem from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";
import { useSleep } from "@/lib/sleep-context";
import { useAuth } from "@/lib/auth-context";
import { router, type Href } from "expo-router";
import { useAppTheme } from "@/lib/theme-context";
import { useSleepLogs } from "@/lib/use-sleep-logs";
import { buildSleepLogsCsv, getSleepLogsCsvFilename } from "@/lib/sleep-export";

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function formatTime(h: number, m: number) {
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${h12}:${pad(m)} ${ampm}`;
}

function TimePicker({ label, hour, minute, onChangeHour, onChangeMinute, color, theme }: {
  label: string; hour: number; minute: number;
  onChangeHour: (h: number) => void; onChangeMinute: (m: number) => void;
  color: string; theme: any;
}) {
  return (
    <View style={settingStyles.timePickerCard}>
      <Text style={[settingStyles.timePickerLabel, { color: theme.textSecondary, fontFamily: "Nunito_600SemiBold" }]}>{label}</Text>
      <Text style={[settingStyles.timePickerValue, { color, fontFamily: "Nunito_800ExtraBold" }]}>
        {formatTime(hour, minute)}
      </Text>
      <View style={settingStyles.adjustRow}>
        <Pressable onPress={() => onChangeHour((hour + 23) % 24)} style={[settingStyles.adjustBtn, { backgroundColor: theme.surface }]}>
          <Ionicons name="remove" size={18} color={theme.text} />
        </Pressable>
        <Text style={[settingStyles.adjustLabel, { color: theme.textSecondary, fontFamily: "Nunito_400Regular" }]}>Hour</Text>
        <Pressable onPress={() => onChangeHour((hour + 1) % 24)} style={[settingStyles.adjustBtn, { backgroundColor: theme.surface }]}>
          <Ionicons name="add" size={18} color={theme.text} />
        </Pressable>
        <View style={{ width: 16 }} />
        <Pressable onPress={() => onChangeMinute((minute + 45) % 60)} style={[settingStyles.adjustBtn, { backgroundColor: theme.surface }]}>
          <Ionicons name="remove" size={18} color={theme.text} />
        </Pressable>
        <Text style={[settingStyles.adjustLabel, { color: theme.textSecondary, fontFamily: "Nunito_400Regular" }]}>Min</Text>
        <Pressable onPress={() => onChangeMinute((minute + 15) % 60)} style={[settingStyles.adjustBtn, { backgroundColor: theme.surface }]}>
          <Ionicons name="add" size={18} color={theme.text} />
        </Pressable>
      </View>
    </View>
  );
}

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { theme, mode, setMode } = useAppTheme();
  const {
    settings, updateSettings, motionEnabled, toggleMotion,
    checklistItems, updateChecklistItems, deleteAllData,
  } = useSleep();
  const { logout, user } = useAuth();
  const { sleepLogs, isLoading: isSleepLogsLoading } = useSleepLogs();

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  const [bedH, setBedH] = useState(settings?.bedtimeHour ?? 22);
  const [bedM, setBedM] = useState(settings?.bedtimeMinute ?? 30);
  const [wakeH, setWakeH] = useState(settings?.wakeHour ?? 7);
  const [wakeM, setWakeM] = useState(settings?.wakeMinute ?? 0);
  const [reminder, setReminder] = useState(settings?.reminderMinutes ?? 30);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isDeletingAll, setIsDeletingAll] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteFeedback, setDeleteFeedback] = useState<null | { tone: "success" | "error"; message: string }>(null);

  const webTopInset = Platform.OS === "web" ? 67 : 0;
  const healthKitRoute = "/healthkit-sync" as Href;

  useEffect(() => {
    if (settings) {
      setBedH(settings.bedtimeHour);
      setBedM(settings.bedtimeMinute);
      setWakeH(settings.wakeHour);
      setWakeM(settings.wakeMinute);
      setReminder(settings.reminderMinutes);
      return;
    }

    setBedH(22);
    setBedM(30);
    setWakeH(7);
    setWakeM(0);
    setReminder(30);
  }, [settings]);

  const handleSaveSchedule = async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await updateSettings({
      bedtimeHour: bedH,
      bedtimeMinute: bedM,
      wakeHour: wakeH,
      wakeMinute: wakeM,
      reminderMinutes: reminder,
    });
    Alert.alert("Saved", "Your schedule has been updated.");
  };

  const performDeleteAll = async () => {
    try {
      setIsDeletingAll(true);
      setDeleteFeedback(null);
      await deleteAllData();
      setShowDeleteConfirm(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      setDeleteFeedback({
        tone: "success",
        message: "All saved sleep data has been permanently removed from this device.",
      });
    } catch {
      setDeleteFeedback({
        tone: "error",
        message: "We couldn't clear your saved sleep data. Please try again.",
      });
    } finally {
      setIsDeletingAll(false);
    }
  };

  const handleDeleteAll = () => {
    if (sleepLogs.length === 0 || isDeletingAll || isSleepLogsLoading) return;
    setDeleteFeedback(null);
    setShowDeleteConfirm(true);
  };

  const toggleChecklistItem = async (id: string) => {
    const updated = checklistItems.map((item) =>
      item.id === id ? { ...item, enabled: !item.enabled } : item
    );
    await updateChecklistItems(updated);
  };

  const handleExportCSV = async () => {
    if (isSleepLogsLoading || isExporting) return;

    if (sleepLogs.length === 0) {
      Alert.alert("No Data", "No sleep logs to export.");
      return;
    }

    try {
      setIsExporting(true);
      const csv = buildSleepLogsCsv(sleepLogs);
      const filename = getSleepLogsCsvFilename();

      if (Platform.OS === "web" && typeof document !== "undefined") {
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        Alert.alert("CSV Exported", `${sleepLogs.length} sleep records were downloaded as ${filename}.`);
        return;
      }

      const directory = FileSystem.documentDirectory ?? FileSystem.cacheDirectory;
      if (!directory) {
        Alert.alert("Export Unavailable", "We couldn't access a writable location for the CSV file on this device.");
        return;
      }

      const fileUri = `${directory}${filename}`;
      await FileSystem.writeAsStringAsync(fileUri, csv, {
        encoding: FileSystem.EncodingType.UTF8,
      });

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileUri, {
          mimeType: "text/csv",
          UTI: "public.comma-separated-values-text",
          dialogTitle: "Export sleep records",
        });
        Alert.alert("CSV Exported", `${sleepLogs.length} sleep records were prepared as ${filename}.`);
        return;
      }

      Alert.alert("CSV Saved", `Your CSV file was saved to ${fileUri}.`);
    } catch {
      Alert.alert("Export Failed", "We couldn't export your CSV file. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  if (showPrivacy) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <ScrollView
          contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + webTopInset + 16, paddingBottom: 100 }]}
          showsVerticalScrollIndicator={false}
        >
          <Pressable onPress={() => setShowPrivacy(false)} style={styles.backRow}>
            <Ionicons name="chevron-back" size={22} color={theme.primary} />
            <Text style={[styles.backText, { color: theme.primary, fontFamily: "Nunito_600SemiBold" }]}>Back</Text>
          </Pressable>
          <Text style={[styles.pageTitle, { color: theme.text, fontFamily: "Nunito_800ExtraBold" }]}>
            Privacy & Data
          </Text>
          <View style={[styles.privacyCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <View style={[styles.dataSummaryRow, { backgroundColor: theme.surface }]}>
              <View style={styles.dataSummaryCopy}>
                <Text style={[styles.dataSummaryLabel, { color: theme.textSecondary, fontFamily: "Nunito_600SemiBold" }]}>
                  Saved sleep records
                </Text>
                <Text style={[styles.dataSummaryValue, { color: theme.text, fontFamily: "Nunito_800ExtraBold" }]}>
                  {isSleepLogsLoading ? "Loading..." : sleepLogs.length}
                </Text>
              </View>
              <Ionicons name="lock-closed-outline" size={22} color={theme.primary} />
            </View>
            <Text style={[styles.privacyHeading, { color: theme.text, fontFamily: "Nunito_700Bold" }]}>
              What We Collect
            </Text>
            <Text style={[styles.privacyBody, { color: theme.textSecondary, fontFamily: "Nunito_400Regular" }]}>
              {`\u2022 Sleep start and end timestamps\n\u2022 Your sleep quality rating (1-5)\n\u2022 Optional tags (caffeine, stress, etc.)\n\u2022 Night ritual checklist completion\n\u2022 Motion count during sleep (if enabled)\n\u2022 Gamification progress (XP, streaks, badges)`}
            </Text>
            <Text style={[styles.privacyHeading, { color: theme.text, fontFamily: "Nunito_700Bold", marginTop: 20 }]}>
              Where It&apos;s Stored
            </Text>
            <Text style={[styles.privacyBody, { color: theme.textSecondary, fontFamily: "Nunito_400Regular" }]}>
              All data is stored locally on your device only. Nothing is ever uploaded to any server or cloud service. We follow data minimisation principles - we only collect what&apos;s needed for the app to function.
            </Text>
            <Text style={[styles.privacyHeading, { color: theme.text, fontFamily: "Nunito_700Bold", marginTop: 20 }]}>
              Your Rights
            </Text>
            <Text style={[styles.privacyBody, { color: theme.textSecondary, fontFamily: "Nunito_400Regular" }]}>
              You can delete all your data at any time using the &quot;Delete All Data&quot; button in settings. This permanently removes all sleep logs, settings, and progress from your device.
            </Text>
            <Text style={[styles.privacyHeading, { color: theme.text, fontFamily: "Nunito_700Bold", marginTop: 20 }]}>
              Motion Tracking
            </Text>
            <Text style={[styles.privacyBody, { color: theme.textSecondary, fontFamily: "Nunito_400Regular" }]}>
              When enabled, the accelerometer samples movement every 5 seconds during sleep. Only a count of movements is stored - no raw sensor data is kept. This helps estimate sleep quality without requiring a wearable. You can disable this anytime.
            </Text>
            <View style={styles.privacyActions}>
              <Pressable
                onPress={handleExportCSV}
                disabled={isExporting || isSleepLogsLoading || sleepLogs.length === 0}
                style={[
                  styles.privacyActionBtn,
                  {
                    backgroundColor: sleepLogs.length === 0 ? theme.border : theme.primary,
                    opacity: isExporting || isSleepLogsLoading ? 0.7 : 1,
                  },
                ]}
              >
                {isExporting ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <>
                    <Ionicons name="download-outline" size={18} color="#fff" />
                    <Text style={[styles.privacyActionBtnText, { fontFamily: "Nunito_700Bold" }]}>Export CSV</Text>
                  </>
                )}
              </Pressable>
              <Pressable
                onPress={handleDeleteAll}
                disabled={isDeletingAll || isSleepLogsLoading || sleepLogs.length === 0}
                style={[
                  styles.privacyActionBtn,
                  {
                    backgroundColor: sleepLogs.length === 0 ? theme.border : theme.error,
                    opacity: isDeletingAll || isSleepLogsLoading ? 0.7 : 1,
                  },
                ]}
              >
                {isDeletingAll ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <>
                    <Ionicons name="trash-outline" size={18} color="#fff" />
                    <Text style={[styles.privacyActionBtnText, { fontFamily: "Nunito_700Bold" }]}>Delete All Data</Text>
                  </>
                )}
              </Pressable>
            </View>
            {deleteFeedback && (
              <View
                style={[
                  styles.feedbackCard,
                  {
                    backgroundColor: deleteFeedback.tone === "success" ? theme.success + "18" : theme.error + "18",
                    borderColor: deleteFeedback.tone === "success" ? theme.success + "45" : theme.error + "45",
                  },
                ]}
              >
                <Ionicons
                  name={deleteFeedback.tone === "success" ? "checkmark-circle" : "warning"}
                  size={18}
                  color={deleteFeedback.tone === "success" ? theme.success : theme.error}
                />
                <Text
                  style={[
                    styles.feedbackText,
                    {
                      color: deleteFeedback.tone === "success" ? theme.success : theme.error,
                      fontFamily: "Nunito_600SemiBold",
                    },
                  ]}
                >
                  {deleteFeedback.message}
                </Text>
              </View>
            )}
            {!isSleepLogsLoading && sleepLogs.length === 0 && (
              <Text style={[styles.emptyDataText, { color: theme.textMuted, fontFamily: "Nunito_400Regular" }]}>
                No sleep records are saved right now, so there&apos;s nothing to export or delete.
              </Text>
            )}
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + webTopInset + 16, paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.pageTitle, { color: theme.text, fontFamily: "Nunito_800ExtraBold" }]}>
          Settings
        </Text>

        <Text style={[styles.sectionHeader, { color: theme.textSecondary, fontFamily: "Nunito_600SemiBold" }]}>
          Sleep Schedule
        </Text>
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <TimePicker label="Bedtime" hour={bedH} minute={bedM} onChangeHour={setBedH} onChangeMinute={setBedM} color={theme.sleepBlue} theme={theme} />
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <TimePicker label="Wake Time" hour={wakeH} minute={wakeM} onChangeHour={setWakeH} onChangeMinute={setWakeM} color={theme.accent} theme={theme} />
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <View style={settingStyles.reminderRow}>
            <Text style={[settingStyles.reminderLabel, { color: theme.textSecondary, fontFamily: "Nunito_600SemiBold" }]}>
              Reminder before bed
            </Text>
            <View style={settingStyles.reminderBtns}>
              {[15, 30, 45, 60, 90].map((m) => (
                <Pressable
                  key={m}
                  onPress={() => setReminder(m)}
                  style={[settingStyles.reminderBtn, { backgroundColor: reminder === m ? theme.primary : theme.surface }]}
                >
                  <Text style={[settingStyles.reminderBtnText, { color: reminder === m ? "#fff" : theme.textSecondary, fontFamily: "Nunito_600SemiBold" }]}>
                    {m}m
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
          <Pressable onPress={handleSaveSchedule} style={[styles.saveBtn, { backgroundColor: theme.primary }]}>
            <Text style={[styles.saveBtnText, { fontFamily: "Nunito_700Bold" }]}>Save Schedule</Text>
          </Pressable>
        </View>

        <Text style={[styles.sectionHeader, { color: theme.textSecondary, fontFamily: "Nunito_600SemiBold" }]}>
          Night Ritual Checklist
        </Text>
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          {checklistItems.map((item) => (
            <View key={item.id} style={styles.checklistRow}>
              <Text style={[styles.checklistLabel, { color: theme.text, fontFamily: "Nunito_400Regular" }]}>
                {item.label}
              </Text>
              <Switch
                value={item.enabled}
                onValueChange={() => toggleChecklistItem(item.id)}
                trackColor={{ false: theme.border, true: theme.primary + "60" }}
                thumbColor={item.enabled ? theme.primary : theme.textMuted}
              />
            </View>
          ))}
        </View>

        <Text style={[styles.sectionHeader, { color: theme.textSecondary, fontFamily: "Nunito_600SemiBold" }]}>
          Advanced Tracking
        </Text>
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.motionRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.motionTitle, { color: theme.text, fontFamily: "Nunito_700Bold" }]}>
                Motion Detection
              </Text>
              <Text style={[styles.motionDesc, { color: theme.textSecondary, fontFamily: "Nunito_400Regular" }]}>
                Uses accelerometer to estimate movement during sleep. Battery-safe sampling every 5 seconds.
              </Text>
            </View>
            <Switch
              value={motionEnabled}
              onValueChange={(val) => toggleMotion(val)}
              trackColor={{ false: theme.border, true: theme.primary + "60" }}
              thumbColor={motionEnabled ? theme.primary : theme.textMuted}
            />
          </View>
        </View>

        <Text style={[styles.sectionHeader, { color: theme.textSecondary, fontFamily: "Nunito_600SemiBold" }]}>
          Data
        </Text>
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <Pressable onPress={() => router.push(healthKitRoute)} style={styles.menuRow}>
            <Ionicons name="heart-outline" size={20} color={theme.primary} />
            <Text style={[styles.menuLabel, { color: theme.text, fontFamily: "Nunito_600SemiBold" }]}>HealthKit Sync</Text>
            <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
          </Pressable>
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <Pressable onPress={() => setShowPrivacy(true)} style={styles.menuRow}>
            <Ionicons name="shield-checkmark-outline" size={20} color={theme.primary} />
            <Text style={[styles.menuLabel, { color: theme.text, fontFamily: "Nunito_600SemiBold" }]}>Privacy & Data</Text>
            <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
          </Pressable>
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <Pressable
            onPress={handleExportCSV}
            disabled={isExporting || isSleepLogsLoading}
            style={[styles.menuRow, (isExporting || isSleepLogsLoading) && styles.menuRowDisabled]}
          >
            <Ionicons name="download-outline" size={20} color={theme.primary} />
            <Text style={[styles.menuLabel, { color: theme.text, fontFamily: "Nunito_600SemiBold" }]}>
              {isExporting ? "Exporting CSV..." : "Export CSV"}
            </Text>
            <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
          </Pressable>
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <Pressable
            onPress={handleDeleteAll}
            disabled={isDeletingAll || isSleepLogsLoading}
            style={[styles.menuRow, (isDeletingAll || isSleepLogsLoading) && styles.menuRowDisabled]}
          >
            <Ionicons name="trash-outline" size={20} color={theme.error} />
            <Text style={[styles.menuLabel, { color: theme.error, fontFamily: "Nunito_600SemiBold" }]}>
              {isDeletingAll ? "Deleting Data..." : "Delete All Data"}
            </Text>
            <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
          </Pressable>
        </View>

        <Text style={[styles.sectionHeader, { color: theme.textSecondary, fontFamily: "Nunito_600SemiBold" }]}>
          Appearance
        </Text>
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          {[
            { id: "light", label: "Light", icon: "sunny-outline" },
            { id: "dark", label: "Dark", icon: "moon-outline" },
            { id: "system", label: "System", icon: "phone-portrait-outline" },
          ].map((option) => {
            const selected = mode === option.id;
            return (
              <Pressable
                key={option.id}
                onPress={() => setMode(option.id as "light" | "dark" | "system")}
                style={styles.menuRow}
              >
                <Ionicons name={option.icon as any} size={20} color={selected ? theme.primary : theme.textMuted} />
                <Text style={[styles.menuLabel, { color: selected ? theme.primary : theme.text, fontFamily: "Nunito_600SemiBold" }]}>
                  {option.label}
                </Text>
                <Ionicons
                  name={selected ? "checkmark-circle" : "ellipse-outline"}
                  size={18}
                  color={selected ? theme.primary : theme.textMuted}
                />
              </Pressable>
            );
          })}
        </View>
        <Text style={[styles.sectionHeader, { color: theme.textSecondary, fontFamily: "Nunito_600SemiBold" }]}>
          Account
        </Text>
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
          <View style={styles.menuRow}>
            <Ionicons name="person-outline" size={20} color={theme.primary} />
            <Text style={[styles.menuLabel, { color: theme.text, fontFamily: "Nunito_600SemiBold" }]}>
              {user?.username ?? "Guest"}
            </Text>
          </View>
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <Pressable onPress={handleLogout} style={styles.menuRow}>
            <Ionicons name="log-out-outline" size={20} color={theme.error} />
            <Text style={[styles.menuLabel, { color: theme.error, fontFamily: "Nunito_600SemiBold" }]}>
              Log Out
            </Text>
          </Pressable>
        </View>
      </ScrollView>

      <Modal
        animationType="fade"
        transparent
        visible={showDeleteConfirm}
        onRequestClose={() => !isDeletingAll && setShowDeleteConfirm(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={[styles.confirmModalCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <View style={[styles.confirmIconWrap, { backgroundColor: theme.error + "16" }]}>
              <Ionicons name="trash-outline" size={22} color={theme.error} />
            </View>
            <Text style={[styles.confirmTitle, { color: theme.text, fontFamily: "Nunito_800ExtraBold" }]}>
              Delete all sleep data?
            </Text>
            <Text style={[styles.confirmBody, { color: theme.textSecondary, fontFamily: "Nunito_400Regular" }]}>
              This permanently removes your saved sleep records, settings, badges, and progress from this device and your synced account.
            </Text>
            <View style={styles.confirmActions}>
              <Pressable
                onPress={() => setShowDeleteConfirm(false)}
                disabled={isDeletingAll}
                style={[styles.confirmSecondaryBtn, { borderColor: theme.border, opacity: isDeletingAll ? 0.6 : 1 }]}
              >
                <Text style={[styles.confirmSecondaryText, { color: theme.text, fontFamily: "Nunito_700Bold" }]}>
                  Cancel
                </Text>
              </Pressable>
              <Pressable
                onPress={performDeleteAll}
                disabled={isDeletingAll}
                style={[styles.confirmPrimaryBtn, { backgroundColor: theme.error, opacity: isDeletingAll ? 0.8 : 1 }]}
              >
                {isDeletingAll ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={[styles.confirmPrimaryText, { fontFamily: "Nunito_700Bold" }]}>Delete Everything</Text>
                )}
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const settingStyles = StyleSheet.create({
  timePickerCard: { alignItems: "center", gap: 8, paddingVertical: 8 },
  timePickerLabel: { fontSize: 13 },
  timePickerValue: { fontSize: 28 },
  adjustRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  adjustBtn: { width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  adjustLabel: { fontSize: 12, width: 32, textAlign: "center" },
  reminderRow: { paddingVertical: 12, gap: 10 },
  reminderLabel: { fontSize: 13 },
  reminderBtns: { flexDirection: "row", gap: 8 },
  reminderBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12 },
  reminderBtnText: { fontSize: 13 },
});

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 20 },
  pageTitle: { fontSize: 28, marginBottom: 24 },
  sectionHeader: { fontSize: 13, textTransform: "uppercase" as const, marginBottom: 8, marginTop: 8 },
  card: { borderRadius: 16, padding: 16, borderWidth: 1, marginBottom: 16 },
  divider: { height: 1, marginVertical: 8 },
  saveBtn: { height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center", marginTop: 8 },
  saveBtnText: { color: "#fff", fontSize: 15 },
  checklistRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 8 },
  checklistLabel: { fontSize: 15, flex: 1 },
  motionRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  motionTitle: { fontSize: 15 },
  motionDesc: { fontSize: 12, lineHeight: 17, marginTop: 4 },
  menuRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 8 },
  menuRowDisabled: { opacity: 0.65 },
  menuLabel: { flex: 1, fontSize: 15 },
  backRow: { flexDirection: "row", alignItems: "center", gap: 4, marginBottom: 16 },
  backText: { fontSize: 15 },
  privacyCard: { borderRadius: 16, padding: 20, borderWidth: 1, marginTop: 16 },
  privacyHeading: { fontSize: 16, marginBottom: 8 },
  privacyBody: { fontSize: 14, lineHeight: 21 },
  dataSummaryRow: { borderRadius: 14, padding: 16, marginBottom: 20, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  dataSummaryCopy: { gap: 4 },
  dataSummaryLabel: { fontSize: 13, textTransform: "uppercase" as const },
  dataSummaryValue: { fontSize: 28 },
  privacyActions: { gap: 12, marginTop: 24 },
  privacyActionBtn: { minHeight: 48, borderRadius: 16, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingHorizontal: 16 },
  privacyActionBtnText: { color: "#fff", fontSize: 15 },
  feedbackCard: { marginTop: 14, borderRadius: 14, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 12, flexDirection: "row", alignItems: "center", gap: 10 },
  feedbackText: { flex: 1, fontSize: 13, lineHeight: 18 },
  emptyDataText: { fontSize: 13, lineHeight: 19, marginTop: 14 },
  modalBackdrop: { flex: 1, backgroundColor: "rgba(15, 23, 42, 0.38)", alignItems: "center", justifyContent: "center", paddingHorizontal: 24 },
  confirmModalCard: { width: "100%", maxWidth: 360, borderRadius: 24, borderWidth: 1, padding: 22, alignItems: "center" },
  confirmIconWrap: { width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center", marginBottom: 14 },
  confirmTitle: { fontSize: 22, textAlign: "center" },
  confirmBody: { fontSize: 14, lineHeight: 21, textAlign: "center", marginTop: 10 },
  confirmActions: { width: "100%", flexDirection: "row", gap: 12, marginTop: 22 },
  confirmSecondaryBtn: { flex: 1, minHeight: 48, borderRadius: 16, borderWidth: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 16 },
  confirmPrimaryBtn: { flex: 1, minHeight: 48, borderRadius: 16, alignItems: "center", justifyContent: "center", paddingHorizontal: 16 },
  confirmSecondaryText: { fontSize: 15 },
  confirmPrimaryText: { color: "#fff", fontSize: 15 },
});
