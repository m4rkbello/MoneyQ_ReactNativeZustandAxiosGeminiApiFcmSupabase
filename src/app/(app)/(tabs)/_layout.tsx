import { DrawerToggleButton } from "@react-navigation/drawer";
import { Tabs } from "expo-router";

import { useBrand } from "@/hooks/use-brand";
import { useRealtime } from "@/hooks/useRealtime";
import { useAuth } from "@/stores/auth";

export default function TabsLayout() {
  useRealtime(useAuth((s) => s.session?.user.id));
  const c = useBrand();
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerLeft: () => <DrawerToggleButton tintColor={c.text} />,
        headerStyle: { backgroundColor: c.card },
        headerTintColor: c.text,
        tabBarStyle: { backgroundColor: c.card, borderTopColor: c.border },
        tabBarActiveTintColor: c.focus,
        tabBarInactiveTintColor: c.placeholder,
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Dashboard" }} />
      <Tabs.Screen name="transactions" options={{ title: "Transactions" }} />
      <Tabs.Screen name="accounts" options={{ title: "Accounts" }} />
      <Tabs.Screen name="more" options={{ title: "More" }} />
    </Tabs>
  );
}
