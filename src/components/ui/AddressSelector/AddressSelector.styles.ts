import { Colors, Spacing, Typography } from "@/src/constants";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  textContainer: {
    flex: 1,
    marginLeft: Spacing.md,
  },

  title: {
    color: Colors.white,
    fontSize: Typography.fontSize.h5,
    fontWeight: Typography.fontWeight.bold,
    textTransform: "uppercase",
  },

  address: {
    color: "rgba(255,255,255,0.9)",
    fontSize: Typography.fontSize.body,
    marginTop: Spacing.s,
  },
});
