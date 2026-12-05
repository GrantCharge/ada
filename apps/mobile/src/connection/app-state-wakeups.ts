import type { Wakeups } from "@t3tools/client-runtime/connection";

export const MOBILE_LONG_BACKGROUND_AFTER_MS = 10_000;

export type MobileApplicationActiveWakeup = Extract<
  Wakeups.ConnectionWakeup,
  "application-active-probe" | "application-active-long"
>;

export function mobileApplicationActiveWakeup(
  leftActiveAtMs: number | null,
  activeAtMs: number,
  backgrounded = true,
): MobileApplicationActiveWakeup | null {
  if (leftActiveAtMs === null) return null;
  if (activeAtMs - leftActiveAtMs >= MOBILE_LONG_BACKGROUND_AFTER_MS) {
    return "application-active-long";
  }
  // iOS goes inactive without suspending for Control Center, alerts, and the app switcher.
  return backgrounded ? "application-active-probe" : null;
}

// iOS can suspend JS before `background` arrives, so time away from `inactive`.
export function makeApplicationActiveWakeups(
  initialState: string | null | undefined,
  nowMs: number,
): (state: string, nowMs: number) => MobileApplicationActiveWakeup | undefined {
  let leftActiveAtMs = initialState === "inactive" || initialState === "background" ? nowMs : null;
  let backgrounded = initialState === "background";
  return (state, atMs) => {
    if (state !== "active") {
      leftActiveAtMs ??= atMs;
      if (state === "background") backgrounded = true;
      return undefined;
    }
    const wakeup = mobileApplicationActiveWakeup(leftActiveAtMs, atMs, backgrounded);
    leftActiveAtMs = null;
    backgrounded = false;
    return wakeup ?? undefined;
  };
}
