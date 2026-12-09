import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

import { MenuButton } from "@/components/menu-button";
import { useBrand } from "@/hooks/use-brand";
import { useRealtime } from "@/hooks/useRealtime";
import { useAuth } from "@/stores/auth";

const icon =
  (name: keyof typeof Ionicons.glyphMap) =>
  ({ color, size }: { color: string; size: number }) => (
    <Ionicons name={name} size={size} color={color} />
  );

export default function TabsLayout() {
  useRealtime(useAuth((s) => s.session?.user.id));
  const c = useBrand();
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerLeft: () => <MenuButton />, // moved here, replaces DrawerToggleButton
        headerStyle: { backgroundColor: c.card },
        headerTintColor: c.text,
        sceneStyle: { backgroundColor: c.background },
        tabBarStyle: { backgroundColor: c.card, borderTopColor: c.border },
        tabBarActiveTintColor: c.focus,
        tabBarInactiveTintColor: c.placeholder,
      }}
    >
      {/* Tabs.Screen entries unchanged */}
    </Tabs>
  );
}
