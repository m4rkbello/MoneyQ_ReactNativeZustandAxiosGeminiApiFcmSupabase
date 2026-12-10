import { Redirect, Stack, useLocalSearchParams } from "expo-router";

import { CrudList } from "@/components/crud/CrudList";
import { getModule } from "@/modules";

export default function ListScreen() {
  const { table } = useLocalSearchParams<{ table: string }>();
  const mod = getModule(table);
  if (!mod) return <Redirect href="/crud/accounts" />;
  return (
    <>
      <Stack.Screen options={{ title: mod.title }} />
      <CrudList mod={mod} />
    </>
  );
}
