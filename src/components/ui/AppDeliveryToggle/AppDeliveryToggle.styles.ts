import { StyleSheet } from "react-native";

import { Colors, Radius, Spacing, Typography } from "@/src/constants";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: Colors.white,
    borderRadius: Radius.pill,
    padding: 4,
    overflow: "hidden",
  },

  button: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
  },

  activeQuick: {
    backgroundColor: Colors.quickOrange,
  },

  activeShopAll: {
    backgroundColor: Colors.teal,
  },

  activeText: {
    color: Colors.textPrimary,
    fontSize: Typography.fontSize.body,
    fontWeight: Typography.fontWeight.bold,
  },

  inactiveText: {
    color: Colors.textPrimary,
    fontSize: Typography.fontSize.body,
    fontWeight: Typography.fontWeight.semibold,
  },
});
