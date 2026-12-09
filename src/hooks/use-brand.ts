import { AuthColors } from "@/constants/brand";
import { useColorScheme } from "react-native";

export const useBrand = () =>
  AuthColors[useColorScheme() === "dark" ? "dark" : "light"];
