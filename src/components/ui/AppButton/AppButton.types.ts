import { ViewStyle } from "react-native";

export interface ButtonProps {
  title: string;
  onPress: () => void;

  loading?: boolean;
  disabled?: boolean;

  variant?: "primary" | "outline";

  style?: ViewStyle;
}
