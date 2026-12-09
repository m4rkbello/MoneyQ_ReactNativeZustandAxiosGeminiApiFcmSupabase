import { Ionicons } from "@expo/vector-icons";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { Pressable } from "react-native";

import { useBrand } from "@/hooks/use-brand";

export function MenuButton() {
  const navigation = useNavigation();
  const c = useBrand();
  return (
    <Pressable
      onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
      hitSlop={8}
      style={{ marginHorizontal: 12 }}
    >
      <Ionicons name="menu" size={24} color={c.text} />
    </Pressable>
  );
}
