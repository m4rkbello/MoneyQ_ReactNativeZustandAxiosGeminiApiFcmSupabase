import { Ionicons } from "@expo/vector-icons";
import {
  DrawerActions,
  type NavigationProp,
  type ParamListBase,
} from "@react-navigation/native";
import { Pressable } from "react-native";

export function MenuButton({
  navigation,
  color,
}: {
  navigation: NavigationProp<ParamListBase>;
  color?: string;
}) {
  return (
    <Pressable
      onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
      hitSlop={8}
      style={{ marginLeft: 16 }}
    >
      <Ionicons name="menu" size={24} color={color} />
    </Pressable>
  );
}
