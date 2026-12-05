import { describe, expect, it } from "@effect/vitest";

import {
  MOBILE_LONG_BACKGROUND_AFTER_MS,
  makeApplicationActiveWakeups,
  mobileApplicationActiveWakeup,
} from "./app-state-wakeups";

describe("mobileApplicationActiveWakeup", () => {
  it.each([
    ["never left active", null, 5_000, true, null],
    ["inactive without background", 0, 5_000, false, null],
    ["background just under 10 s", 0, 9_999, true, "application-active-probe"],
    ["background of 10 s or more", 0, 10_000, true, "application-active-long"],
    ["inactive of 10 s or more", 0, 10_000, false, "application-active-long"],
  ] as const)("%s", (_case, leftActiveAtMs, activeAtMs, backgrounded, expected) => {
    expect(mobileApplicationActiveWakeup(leftActiveAtMs, activeAtMs, backgrounded)).toBe(expected);
  });
});

describe("makeApplicationActiveWakeups", () => {
  it("replaces the session after a screen lock whose background event arrives on resume", () => {
    const wakeupFor = makeApplicationActiveWakeups("active", 0);

    // JS handles `inactive` at the lock, is suspended for minutes, then
    // receives the queued `background` just before `active`.
    expect(wakeupFor("inactive", 1_000)).toBeUndefined();
    expect(wakeupFor("background", 181_000)).toBeUndefined();
    expect(wakeupFor("active", 181_010)).toBe("application-active-long");
  });

  it("replaces the session after a long inactive spell with no background event", () => {
    const wakeupFor = makeApplicationActiveWakeups("active", 0);

    wakeupFor("inactive", 1_000);
    expect(wakeupFor("active", 1_000 + MOBILE_LONG_BACKGROUND_AFTER_MS)).toBe(
      "application-active-long",
    );
  });

  it("skips a short inactive spell and probes after a short background", () => {
    const wakeupFor = makeApplicationActiveWakeups("active", 0);

    wakeupFor("inactive", 1_000);
    expect(wakeupFor("active", 3_000)).toBeUndefined();
    wakeupFor("inactive", 59_000);
    wakeupFor("background", 60_000);
    expect(wakeupFor("active", 62_000)).toBe("application-active-probe");
  });

  it("times a launch into the background from launch", () => {
    const wakeupFor = makeApplicationActiveWakeups("background", 0);

    expect(wakeupFor("active", MOBILE_LONG_BACKGROUND_AFTER_MS)).toBe("application-active-long");
  });
});
