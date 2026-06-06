import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { View } from "react-native";

import AppDeliveryToggle from "@/src/components/ui/AppDeliveryToggle/AppDeliveryToggle";
import { useThemeMode } from "@/src/hooks/useThemeMode";
import { styles } from "./home.styles";

const Home = () => {
  const { headerGradient } = useThemeMode();

  return (
    <LinearGradient
      colors={headerGradient.colors}
      start={headerGradient.start}
      end={headerGradient.end}
      style={styles.container}
    >
      <View style={styles.header}>
        <AppDeliveryToggle />
      </View>
    </LinearGradient>
  );
};

export default Home;
