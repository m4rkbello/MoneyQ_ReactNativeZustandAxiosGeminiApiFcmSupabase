import { Stack } from "expo-router";
import { ScrollView } from "react-native";

import { ModuleMenu } from "@/components/crud/ModuleMenu";

export default function CrudMenu() {
  return (
    <>
      <Stack.Screen options={{ title: "Manage data" }} />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <ModuleMenu />
      </ScrollView>
    </>
  );
}
