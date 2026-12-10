import { router, type Href } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { useBrand } from "@/hooks/use-brand";
import { MODULE_LIST } from "@/modules";

export function ModuleMenu() {
  const c = useBrand();
  return (
    <View style={{ gap: 10 }}>
      {MODULE_LIST.map((m) => (
        <Pressable
          key={m.table}
          onPress={() => router.push(`/crud/${m.table}` as Href)}
          style={({ pressed }) => ({
            backgroundColor: c.card,
            borderColor: c.border,
            borderWidth: 1,
            borderRadius: 14,
            padding: 16,
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <Text style={{ color: c.text, fontSize: 16, fontWeight: "600" }}>
            {m.title}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
