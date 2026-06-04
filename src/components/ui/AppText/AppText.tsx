import React from "react";
import { Text } from "react-native";

import { styles } from "./AppText.styles";
import { TextProps } from "./AppText.types";

const variantStyles = {
  hero: styles.hero,
  title: styles.title,
  subtitle: styles.subtitle,
  body: styles.body,
  caption: styles.caption,
  button: styles.button,
};

const AppText = ({
  children,
  variant = "body",
  color,
  center,
  style,
  numberOfLines,
}: TextProps) => {
  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        variantStyles[variant],
        color && { color },
        center && { textAlign: "center" },
        style,
      ]}
    >
      {children}
    </Text>
  );
};

export default AppText;
