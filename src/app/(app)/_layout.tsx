import {
  DrawerContentScrollView,
  DrawerItem,
  type DrawerContentComponentProps,
} from "@react-navigation/drawer";
import { router, usePathname } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { Text } from "react-native";

import { useBrand } from "@/hooks/use-brand";
import { CRUD_TABLES } from "@/lib/crud-tables";

function CustomDrawerContent(props: DrawerContentComponentProps) {
  const c = useBrand();
  const pathname = usePathname();

  const go = (href: string) => {
    props.navigation.closeDrawer();
    router.push(href as any);
  };

  return (
    <DrawerContentScrollView {...props}>
      <DrawerItem
        label="Dashboard"
        focused={pathname === "/" || pathname === "/index"}
        onPress={() => go("/")}
      />
      <Text
        style={{
          marginTop: 16,
          marginBottom: 4,
          marginLeft: 20,
          fontSize: 12,
          fontWeight: "600",
          color: c.text,
          opacity: 0.6,
        }}
      >
        MANAGE DATA
      </Text>
      {CRUD_TABLES.map((t) => (
        <DrawerItem
          key={t.slug}
          label={t.label}
          focused={pathname === `/crud/${t.slug}`}
          onPress={() => go(`/crud/${t.slug}`)}
        />
      ))}
    </DrawerContentScrollView>
  );
}

export default function AppLayout() {
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Drawer.Screen name="(tabs)" options={{ title: "Dashboard" }} />
      <Drawer.Screen name="crud" options={{ title: "Manage data" }} />
    </Drawer>
  );
}
