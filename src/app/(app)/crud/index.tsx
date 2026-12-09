import { Link, Stack, type Href } from "expo-router";
import { ScrollView, Text, View } from "react-native";

import { useBrand } from "@/hooks/use-brand";
import { MODULE_LIST } from "@/modules";

export default function CrudMenu() {
  const c = useBrand();
  return (
    <>
      <Stack.Screen options={{ title: "Manage data" }} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 10 }}>
        {MODULE_LIST.map((m) => (
          <Link key={m.table} href={`/crud/${m.table}` as Href} asChild>
            <View
              style={{
                backgroundColor: c.card,
                borderColor: c.border,
                borderWidth: 1,
                borderRadius: 14,
                padding: 16,
              }}
            >
              <Text style={{ color: c.text, fontSize: 16, fontWeight: "600" }}>
                {m.title}
              </Text>
            </View>
          </Link>
        ))}
      </ScrollView>
    </>
  );
}
