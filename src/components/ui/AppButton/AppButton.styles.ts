import { StyleSheet } from "react-native";

import { Colors, Radius, Spacing } from "@/src/constants";

export const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    borderRadius: Radius.pill,
  },

  disabled: {
    opacity: 0.6,
  },

  fullWidth: {
    width: "100%",
  },

  // variants

  primary: {
    backgroundColor: Colors.teal,
  },

  secondary: {
    backgroundColor: Colors.secondary,
  },

  outline: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },

  ghost: {
    backgroundColor: Colors.transparent,
  },

  text: {
    backgroundColor: Colors.transparent,
  },

  danger: {
    backgroundColor: Colors.danger,
  },

  success: {
    backgroundColor: Colors.success,
  },

  // sizes

  xs: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },

  sm: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.base,
  },

  md: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },

  lg: {
    paddingVertical: Spacing.base,
    paddingHorizontal: Spacing.xl,
  },

  content: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconLeft: {
    marginRight: Spacing.sm,
  },

  iconRight: {
    marginLeft: Spacing.sm,
  },
});
