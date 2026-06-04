import { StyleSheet } from "react-native";

import { Colors, Radius } from "@/src/constants";

export const styles = StyleSheet.create({
  primary: {
    backgroundColor: Colors.teal,
    borderRadius: Radius.pill,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
  },

  outline: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    borderRadius: Radius.pill,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
  },

  disabled: {
    opacity: 0.6,
  },
});
