import React from "react";
import { Pressable, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { Colors, IconSize } from "@/src/constants";

import { styles } from "./AppIcon.styles";
import { AppIconProps } from "./AppIcon.types";

const AppIcon = ({
  name,

  size = "md",

  color = Colors.textPrimary,

  backgroundColor,

  disabled = false,

  onPress,
}: AppIconProps) => {
  const icon = (
    <View
      style={[
        styles.container,

        backgroundColor && {
          backgroundColor,
          width: IconSize[size] + 16,
          height: IconSize[size] + 16,
          borderRadius: 999,
        },

        disabled && styles.disabled,
      ]}
    >
      <Ionicons name={name} size={IconSize[size]} color={color} />
    </View>
  );

  if (onPress) {
    return (
      <Pressable disabled={disabled} onPress={onPress}>
        {icon}
      </Pressable>
    );
  }

  return icon;
};

export default AppIcon;
