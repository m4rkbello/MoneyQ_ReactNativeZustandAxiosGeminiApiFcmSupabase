import { Redirect, Stack, useLocalSearchParams } from "expo-router";

import { CrudForm } from "@/components/crud/CrudForm";
import { getModule } from "@/modules";

export default function FormScreen() {
  const { table, id } = useLocalSearchParams<{ table: string; id: string }>();
  const mod = getModule(table);
  if (!mod || !id) return <Redirect href="/crud" />;
  if (id === "new" ? mod.canCreate === false : mod.canEdit === false)
    return <Redirect href="/crud" />;
  return (
    <>
      <Stack.Screen
        options={{
          title:
            id === "new"
              ? `New ${mod.singular.toLowerCase()}`
              : `Edit ${mod.singular.toLowerCase()}`,
        }}
      />
      <CrudForm mod={mod} id={id} />
    </>
  );
}
