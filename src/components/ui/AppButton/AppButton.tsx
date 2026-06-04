import React from "react";
import { ActivityIndicator, TouchableOpacity } from "react-native";

import Text from "../AppText/AppText";
import { styles } from "./AppButton.styles";
import { ButtonProps } from "./AppButton.types";

const AppButton = ({
  title,
  onPress,
  loading,
  disabled,
  variant = "primary",
  style,
}: ButtonProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled || loading}
      onPress={onPress}
      style={[styles[variant], disabled && styles.disabled, style]}
    >
      {loading ? (
        <ActivityIndicator color="#FFF" />
      ) : (
        <Text variant="button">{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default AppButton;
