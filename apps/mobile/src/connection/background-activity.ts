import { BackgroundActivity } from "@t3tools/client-runtime/rpc";
import * as Effect from "effect/Effect";
import { AppState } from "react-native";

import * as MobileStorage from "../persistence/mobile-storage";

/** This install's client id, shared by activity leases and focus requests. */
export const mobileClientId = Effect.gen(function* () {
  const storage = yield* MobileStorage.MobileStorage;
  return yield* storage.loadOrCreateAgentAwarenessDeviceId.pipe(
    Effect.map((deviceId) => `mobile-${deviceId}`),
    Effect.orElseSucceed(() => "ephemeral-mobile-client"),
  );
});

const activity = BackgroundActivity.makeBackgroundActivity({
  clientKind: "mobile",
  reportConnectionTrouble: true,
  clientId: mobileClientId,
  appState: {
    current: () => AppState.currentState,
    onChange: (listener) => {
      const subscription = AppState.addEventListener("change", listener);
      return () => subscription.remove();
    },
  },
});

export const layerObserver = activity.layerObserver;
export const layerReporter = activity.layerReporter;
