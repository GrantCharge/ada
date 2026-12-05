import { MOBILE_APP_NAME } from "./mobileBranding";
import {
  DEFAULT_MOBILE_THEME_ID,
  MOBILE_THEME_OPTIONS as SHARED_MOBILE_THEME_OPTIONS,
} from "@t3tools/shared/mobileTheme";

// The theme derivation is shared with apps/mobile-nitro.
export * from "@t3tools/shared/mobileTheme";

export const MOBILE_THEME_OPTIONS: typeof SHARED_MOBILE_THEME_OPTIONS =
  SHARED_MOBILE_THEME_OPTIONS.map((option) =>
    option.id === DEFAULT_MOBILE_THEME_ID ? { ...option, label: MOBILE_APP_NAME } : option,
  );
