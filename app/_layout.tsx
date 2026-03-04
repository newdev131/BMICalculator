import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerTitle: "My Health App",
        headerStyle: { backgroundColor: "#4630EB" },
        headerTintColor: "#fff",
      }}
    />
  );
}
