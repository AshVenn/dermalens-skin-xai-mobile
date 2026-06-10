import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#071A2B",
        },
        headerTintColor: "#FFFFFF",
        headerTitleStyle: {
          fontWeight: "700",
        },
        contentStyle: {
          backgroundColor: "#F4F7FA",
        },
      }}
    >
      <Stack.Screen name="index" options={{ title: "Skin XAI" }} />
      <Stack.Screen name="image-input" options={{ title: "Analyse d'image" }} />
      <Stack.Screen name="result" options={{ title: "Résultat" }} />
      <Stack.Screen name="explanation" options={{ title: "Explication" }} />
    </Stack>
  );
}