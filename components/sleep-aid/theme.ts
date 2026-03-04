export const SLEEP_AID_CARD_RADIUS = 18;

export function getSleepAidGradient(isDark: boolean, backgroundColor: string): [string, string, string] {
  if (isDark) {
    return ["#070B1A", backgroundColor, "#080E24"];
  }
  return ["#F7F9FF", backgroundColor, "#EEF3FF"];
}
