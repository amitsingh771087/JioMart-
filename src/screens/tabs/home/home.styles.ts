import { StyleSheet } from "react-native";

import { Colors, Radius, Shadows, Spacing } from "@/src/constants";

export const styles = StyleSheet.create({
  container: {},

  header: {
    paddingTop: Spacing.base,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.base,
  },

  addressContainer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },

  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
  },

  searchContainer: {
    flex: 1,
  },

  searchInput: {
    backgroundColor: Colors.white,
    borderWidth: 0,
    minHeight: 56,
  },

  profileButton: {
    width: 56,
    height: 56,
    marginLeft: Spacing.md,

    justifyContent: "center",
    alignItems: "center",

    borderRadius: Radius.circle,
    backgroundColor: Colors.white,

    ...Shadows,
  },
});
