// src/app/(app)/_layout.tsx
import { Drawer } from "expo-router/drawer";

export default function AppLayout() {
  return (
    <Drawer screenOptions={{ headerShown: false }}>
      <Drawer.Screen name="(tabs)" options={{ title: "Dashboard" }} />
      <Drawer.Screen name="crud" options={{ title: "Manage data" }} />
    </Drawer>
  );
}
