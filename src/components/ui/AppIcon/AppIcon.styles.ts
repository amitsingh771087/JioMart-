import { StyleSheet } from "react-native";

import { Radius } from "@/src/constants";

export const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },

  disabled: {
    opacity: 0.5,
  },

  circle: {
    borderRadius: Radius.circle,
    alignItems: "center",
    justifyContent: "center",
  },
});
