import { Colors, Radius } from "@/src/constants";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },

  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },

  sheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    overflow: "hidden",
  },

  handle: {
    width: 50,
    height: 5,
    borderRadius: Radius.circle,
    backgroundColor: Colors.handleBackground,
    alignSelf: "center",
    marginTop: 10,
    marginBottom: 20,
  },
});
