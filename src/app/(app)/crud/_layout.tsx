// src/app/(app)/crud/_layout.tsx
import { Stack } from "expo-router";

import { MenuButton } from "@/components/menu-button";
import { useBrand } from "@/hooks/use-brand";

export default function CrudLayout() {
  const c = useBrand();
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: c.card },
        headerTintColor: c.text,
        contentStyle: { backgroundColor: c.background },
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: "Manage data", headerLeft: () => <MenuButton /> }}
      />
      <Stack.Screen name="[table]/index" options={{ title: "Records" }} />
      <Stack.Screen name="[table]/[id]" options={{ title: "Edit record" }} />
    </Stack>
  );
}
