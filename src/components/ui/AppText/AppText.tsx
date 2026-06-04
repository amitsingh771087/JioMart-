import React from "react";
import { Text } from "react-native";

import { styles } from "./AppText.styles";
import { TextProps } from "./AppText.types";

const variantStyles = {
  hero: styles.hero,

  h1: styles.h1,
  h2: styles.h2,
  h3: styles.h3,
  h4: styles.h4,
  h5: styles.h5,
  h6: styles.h6,

  body: styles.body,
  bodySmall: styles.bodySmall,

  label: styles.label,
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
        color ? { color } : undefined,
        center ? { textAlign: "center" } : undefined,
        style,
      ]}
    >
      {children}
    </Text>
  );
};

export default AppText;
