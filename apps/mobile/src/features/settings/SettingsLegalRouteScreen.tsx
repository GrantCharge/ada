import { useGT } from "gt-react-native";
import { LICENSE_URL } from "@t3tools/shared/cliRelease";

import { SettingsLegalDocumentRouteScreen } from "./components/SettingsLegalDocumentRouteScreen";

export function SettingsLegalRouteScreen() {
  const gt = useGT();
  return (
    <SettingsLegalDocumentRouteScreen
      documentName={gt`License`}
      documentUrl={LICENSE_URL}
    />
  );
}
