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
        headerLeft: () => <MenuButton />,
        headerStyle: { backgroundColor: c.card },
        headerTintColor: c.text,
        sceneStyle: { backgroundColor: c.background },
        tabBarStyle: { backgroundColor: c.card, borderTopColor: c.border },
        tabBarActiveTintColor: c.focus,
        tabBarInactiveTintColor: c.placeholder,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Dashboard", tabBarIcon: icon("home-outline") }}
      />
      <Tabs.Screen
        name="transactions"
        options={{
          title: "Transactions",
          tabBarIcon: icon("swap-horizontal-outline"),
        }}
      />
      <Tabs.Screen
        name="accounts"
        options={{ title: "Accounts", tabBarIcon: icon("wallet-outline") }}
      />
      <Tabs.Screen
        name="more"
        options={{ title: "More", tabBarIcon: icon("grid-outline") }}
      />
    </Tabs>
  );
}
