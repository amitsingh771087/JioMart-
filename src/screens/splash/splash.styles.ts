import { Colors, Typography } from "@/src/constants";
import { StyleSheet } from "react-native";

export const splashStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  logoContainer: {
    width: 90,
    height: 90,
    backgroundColor: Colors.white,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",

    // Optional shadow
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },

  logo: {
    width: 80,
    height: 80,
  },
  title: {
    position: "absolute",
    color: Colors.white,
    fontSize: Typography.fontSize.hero,
    fontWeight: "700",
    left: 95, // appears to the right of logo
  },
});
