import React from "react";
import { TouchableOpacity, View } from "react-native";

import AppText from "../AppText/AppText";

import { useDeliveryStore } from "@/src/store/useDeliveryStore";

import { Colors } from "@/src/constants";
import { styles } from "./AppDeliveryToggle.styles";

const AppDeliveryToggle = () => {
  const { mode, setMode } = useDeliveryStore();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, mode === "quick" && styles.activeQuick]}
        onPress={() => setMode("quick")}
      >
        <AppText
          style={mode === "quick" ? styles.activeText : styles.inactiveText}
          color={Colors.primary}
        >
          Quick
        </AppText>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, mode === "shopAll" && styles.activeShopAll]}
        onPress={() => setMode("shopAll")}
      >
        <AppText
          style={mode === "shopAll" ? styles.activeText : styles.inactiveText}
        >
          Shop All
        </AppText>
      </TouchableOpacity>
    </View>
  );
};

export default AppDeliveryToggle;
