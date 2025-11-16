import { PreferencesProvider } from "@/contexts/PreferencesContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <PreferencesProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </PreferencesProvider>
  );
}
