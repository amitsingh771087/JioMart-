import React from "react";
import { ActivityIndicator, TouchableOpacity, View } from "react-native";

import AppText from "../AppText/AppText";

import { Colors } from "@/src/constants";

import { styles } from "./AppButton.styles";
import { ButtonProps } from "./AppButton.types";

const AppButton = ({
  title,
  onPress,

  variant = "primary",
  size = "md",

  loading = false,
  disabled = false,

  fullWidth = false,

  leftIcon,
  rightIcon,

  backgroundColor,
  textColor,

  style,
}: ButtonProps) => {
  const getTextColor = () => {
    if (textColor) return textColor;

    switch (variant) {
      case "outline":
      case "ghost":
      case "text":
        return Colors.teal;

      default:
        return Colors.white;
    }
  };

  return (
    <TouchableOpacity
        accessibilityLabel={title}
        accessibilityRole="button"
        accessibilityState={{ disabled: disabled || loading }}
      activeOpacity={0.8}
      disabled={disabled || loading}
      onPress={onPress}
      style={[
        styles.base,
        styles[variant],
        styles[size],
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        backgroundColor && {
          backgroundColor,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <View style={styles.content}>
          {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}

          <AppText
            variant="button"
            color={getTextColor()}
            style={
              variant === "text"
                ? {
                    textDecorationLine: "underline",
                  }
                : undefined
            }
          >
            {title}
          </AppText>

          {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
        </View>
      )}
    </TouchableOpacity>
  );
};

export default AppButton;
