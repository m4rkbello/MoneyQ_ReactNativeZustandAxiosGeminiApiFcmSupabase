import { Stack } from "expo-router";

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
    />
  );
}
