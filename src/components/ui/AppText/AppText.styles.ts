import { Colors, Typography } from "@/src/constants";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  hero: {
    fontSize: Typography.fontSize.hero,
    fontWeight: Typography.fontWeight.extrabold,
    color: Colors.textPrimary,
  },

  h1: {
    fontSize: Typography.fontSize.h1,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },

  h2: {
    fontSize: Typography.fontSize.h2,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },

  h3: {
    fontSize: Typography.fontSize.h3,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },

  h4: {
    fontSize: Typography.fontSize.h4,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.textPrimary,
  },

  h5: {
    fontSize: Typography.fontSize.h5,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.textPrimary,
  },

  h6: {
    fontSize: Typography.fontSize.h6,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.textPrimary,
  },

  body: {
    fontSize: Typography.fontSize.body,
    color: Colors.textSecondary,
    lineHeight: 22,
  },

  bodySmall: {
    fontSize: Typography.fontSize.bodySmall,
    color: Colors.textSecondary,
    lineHeight: 18,
  },

  label: {
    fontSize: Typography.fontSize.label,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.textPrimary,
  },

  caption: {
    fontSize: Typography.fontSize.caption,
    color: Colors.textMuted,
  },

  button: {
    fontSize: Typography.fontSize.button,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.white,
  },
});
