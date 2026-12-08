import { Pressable, Text, TextInput, View } from "react-native";

import { useBrand } from "@/hooks/use-brand";

export function SearchBar({
  value,
  onChangeText,
  placeholder,
}: {
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
}) {
  const c = useBrand();
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: 16,
        marginTop: 12,
        backgroundColor: c.card,
        borderColor: c.border,
        borderWidth: 1.5,
        borderRadius: 12,
        paddingHorizontal: 12,
      }}
    >
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder ?? "Search"}
        placeholderTextColor={c.placeholder}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        style={{ flex: 1, color: c.text, paddingVertical: 12, fontSize: 16 }}
      />
      {!!value && (
        <Pressable onPress={() => onChangeText("")} hitSlop={12}>
          <Text style={{ color: c.placeholder, fontSize: 18 }}>✕</Text>
        </Pressable>
      )}
    </View>
  );
}
