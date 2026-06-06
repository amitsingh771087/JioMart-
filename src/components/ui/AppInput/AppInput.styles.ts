import { StyleSheet } from "react-native";

import { Colors, Radius, Shadows, Spacing, Typography } from "@/src/constants";

export const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",

    minHeight: 58,

    backgroundColor: Colors.white,

    borderWidth: 1,
    borderRadius: Radius.pill,

    paddingHorizontal: Spacing.base,

    ...Shadows.card,
  },

  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: Radius.circle,

    justifyContent: "center",
    alignItems: "center",

    backgroundColor: Colors.white,

    marginRight: Spacing.sm,
  },

  input: {
    flex: 1,

    color: Colors.textPrimary,

    fontSize: Typography.fontSize.bodySmall,

    paddingVertical: 14,
  },

  placeholder: {
    position: "absolute",

    left: 64,

    color: Colors.textMuted,

    fontSize: Typography.fontSize.body,
  },

  helperText: {
    marginTop: Spacing.xs,
    marginLeft: Spacing.sm,

    fontSize: Typography.fontSize.bodySmall,
  },
});
