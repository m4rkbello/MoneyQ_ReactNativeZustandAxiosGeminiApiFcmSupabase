import { AuthColors } from "@/constants/brand";
import { useColorScheme } from "@/hooks/use-color-scheme";

export const useBrand = () =>
  AuthColors[useColorScheme() === "dark" ? "dark" : "light"];
