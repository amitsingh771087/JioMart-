import { Colors, Typography } from "@/src/constants";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  hero: {
    fontSize: Typography.fontSize.hero,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },

  title: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },

  subtitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semibold,
    color: Colors.textPrimary,
  },

  body: {
    fontSize: Typography.fontSize.base,
    color: Colors.textSecondary,
  },

  caption: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textMuted,
  },

  button: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.white,
  },
});
