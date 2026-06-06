import React, { useEffect } from "react";

import { Animated, TextInput, TouchableOpacity, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import AppText from "../AppText/AppText";

import { Colors } from "@/src/constants";
import { styles } from "./AppInput.styles";
import { AppInputProps } from "./AppInput.types";

const AppInput = ({
  value,
  onChangeText,

  placeholder,

  state = "default",
  helperText,

  leftIcon,
  rightIcon,

  onRightIconPress,

  phone = false,
  animatedPlaceholder = true,

  disabled,
  ...rest
}: AppInputProps) => {
  const animated = React.useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animated, {
      toValue: value ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [value]);

  const borderColor = {
    default: Colors.borderLight,
    success: Colors.successGreen,
    warning: Colors.warningBorder,
    error: Colors.errorRed,
  }[state];

  const helperColor = {
    default: Colors.textSecondary,
    success: Colors.successGreen,
    warning: Colors.warningBorder,
    error: Colors.errorRed,
  }[state];

  const handleChange = (text: string) => {
    if (phone) {
      const cleaned = text.replace(/[^0-9]/g, "");

      if (cleaned.length <= 10) {
        onChangeText(cleaned);
      }

      return;
    }

    onChangeText(text);
  };

  const animatedStyle = {
    top: animated.interpolate({
      inputRange: [0, 1],
      outputRange: [18, -10],
    }),

    fontSize: animated.interpolate({
      inputRange: [0, 1],
      outputRange: [14, 12],
    }),

    color: animated.interpolate({
      inputRange: [0, 1],
      outputRange: [Colors.textMuted, Colors.teal],
    }),
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.inputWrapper,
          {
            borderColor,
          },
        ]}
      >
        {leftIcon && (
          <View style={styles.iconContainer}>
            <Ionicons name={leftIcon} size={20} color={Colors.teal} />
          </View>
        )}

        {animatedPlaceholder && placeholder && (
          <Animated.Text
            pointerEvents="none"
            style={[styles.placeholder, animatedStyle]}
          >
            {placeholder}
          </Animated.Text>
        )}

        <TextInput
          value={value}
          editable={!disabled}
          onChangeText={handleChange}
          keyboardType={phone ? "number-pad" : rest.keyboardType}
          style={styles.input}
          placeholder={animatedPlaceholder ? "" : placeholder}
          {...rest}
        />

        {rightIcon && (
          <TouchableOpacity activeOpacity={0.7} onPress={onRightIconPress}>
            <View style={styles.iconContainer}>
              <Ionicons name={rightIcon} size={20} color={Colors.teal} />
            </View>
          </TouchableOpacity>
        )}
      </View>

      {helperText && (
        <AppText
          variant="caption"
          color={helperColor}
          style={styles.helperText}
        >
          {helperText}
        </AppText>
      )}
    </View>
  );
};

export default AppInput;
