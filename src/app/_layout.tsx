import { DrawerContentScrollView } from "@react-navigation/drawer";
import { router, type Href } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { Pressable, Text } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { useBrand } from "@/hooks/use-brand";
import { supabase } from "@/lib/supabase";
import { MODULE_LIST } from "@/modules";

function Sidebar(props: any) {
  const c = useBrand();
  const go = (href: string) => {
    router.push(href as Href);
    props.navigation.closeDrawer();
  };
  return (
    <DrawerContentScrollView {...props} style={{ backgroundColor: c.card }}>
      <Text
        style={{
          color: c.accent,
          fontSize: 20,
          fontWeight: "700",
          padding: 16,
        }}
      >
        MoneyQ
      </Text>
      <Pressable onPress={() => go("/")} style={{ padding: 16 }}>
        <Text style={{ color: c.text, fontWeight: "600" }}>Dashboard</Text>
      </Pressable>
      {MODULE_LIST.map((m) => (
        <Pressable
          key={m.table}
          onPress={() => go(`/crud/${m.table}`)}
          style={{ padding: 16 }}
        >
          <Text style={{ color: c.text }}>{m.title}</Text>
        </Pressable>
      ))}
      <Pressable
        onPress={() => supabase.auth.signOut()}
        style={{ padding: 16 }}
      >
        <Text style={{ color: c.error }}>Log out</Text>
      </Pressable>
    </DrawerContentScrollView>
  );
}

export default function AppLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer drawerContent={Sidebar} screenOptions={{ headerShown: false }}>
        <Drawer.Screen name="(tabs)" options={{ title: "Home" }} />
        <Drawer.Screen name="crud" options={{ title: "Manage data" }} />
      </Drawer>
    </GestureHandlerRootView>
  );
}
