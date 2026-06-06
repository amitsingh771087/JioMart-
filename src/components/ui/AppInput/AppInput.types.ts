import { Ionicons } from "@expo/vector-icons";
import { TextInputProps } from "react-native";

export type InputState = "default" | "success" | "warning" | "error";

export interface AppInputProps extends TextInputProps {
  label?: string;
  placeholder?: string;

  value: string;
  onChangeText: (text: string) => void;

  state?: InputState;
  helperText?: string;

  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;

  onRightIconPress?: () => void;

  phone?: boolean;
  animatedPlaceholder?: boolean;

  disabled?: boolean;
}
