import { Colors, Radius, Spacing } from "@/src/constants";
import { StyleSheet } from "react-native";

export const onboardingStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.tealDark,
  },

  topSection: {
    flex: 0.45,
    padding: Spacing.xl,
    justifyContent: "center",
    gap: Spacing.xxl,
  },

  // Bottom Sheet Content

  bottomSheetContent: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    justifyContent: "center",
    gap: Spacing.lg,
  },

  title: {
    marginBottom: Spacing.sm,
  },

  description: {
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: Spacing.xxl,
  },

  permissionRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: Spacing.xxl,
  },

  permissionIconContainer: {
    width: 48,
    height: 48,
    borderRadius: Radius.circle,

    // justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.md,
  },

  permissionContent: {
    flex: 1,
  },

  permissionTitle: {
    marginBottom: 4,
  },

  permissionDescription: {
    color: Colors.textSecondary,
    lineHeight: 20,
  },

  buttonContainer: {
    gap: Spacing.base,
  },

  linkButton: {
    alignItems: "center",
    paddingVertical: Spacing.sm,
  },
});
