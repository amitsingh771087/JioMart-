import { ComponentProps } from "react";

import { Ionicons } from "@expo/vector-icons";

export type IconName = ComponentProps<typeof Ionicons>["name"];

export type IconSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface AppIconProps {
  name: IconName;

  size?: IconSize;

  color?: string;

  backgroundColor?: string;

  disabled?: boolean;

  onPress?: () => void;
}
