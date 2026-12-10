import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useEffect } from "react";

import { MenuButton } from "@/components/menu-button";
import { useBrand } from "@/hooks/use-brand";
import { useRealtime } from "@/hooks/useRealtime";
import { registerPush } from "@/lib/push";
import { useAuth } from "@/stores/auth";

const icon =
  (name: keyof typeof Ionicons.glyphMap) =>
  ({ color, size }: { color: string; size: number }) => (
    <Ionicons name={name} size={size} color={color} />
  );

export default function TabsLayout() {
  const uid = useAuth((s) => s.session?.user.id);
  useRealtime(uid);
  const c = useBrand();

  useEffect(() => {
    if (uid) void registerPush();
  }, [uid]);

  return (
    <Tabs
      screenOptions={({ navigation }) => ({
        headerShown: true,
        headerLeft: ({ tintColor }) => (
          <MenuButton navigation={navigation} color={tintColor} />
        ),
        headerStyle: { backgroundColor: c.card },
        headerTintColor: c.text,
        sceneStyle: { backgroundColor: c.background },
      })}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Dashboard", tabBarIcon: icon("home") }}
      />
      <Tabs.Screen
        name="transactions"
        options={{ title: "Transactions", tabBarIcon: icon("swap-vertical") }}
      />
      <Tabs.Screen
        name="accounts"
        options={{ title: "Accounts", tabBarIcon: icon("wallet") }}
      />
      <Tabs.Screen
        name="insights"
        options={{ title: "Insights", tabBarIcon: icon("sparkles") }}
      />
      <Tabs.Screen
        name="more"
        options={{ title: "More", tabBarIcon: icon("grid") }}
      />
    </Tabs>
  );
}
