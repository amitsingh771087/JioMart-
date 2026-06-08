import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import { View } from "react-native";

import AddressSelector from "@/src/components/ui/AddressSelector/AddressSelector";
import AppDeliveryToggle from "@/src/components/ui/AppDeliveryToggle/AppDeliveryToggle";
import AppIcon from "@/src/components/ui/AppIcon/AppIcon";
import AppInput from "@/src/components/ui/AppInput/AppInput";
import { Colors } from "@/src/constants";
import { useThemeMode } from "@/src/hooks/useThemeMode";
import { Navigation } from "@/src/navigation/navigation";

import { styles } from "./home.styles";

const Home = () => {
  const { headerGradient } = useThemeMode();

  const [search, setSearch] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const placeholders = [
    'Search for "aata"',
    'Search for "milk"',
    'Search for "rice"',
    'Search for "oil"',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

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

      <View style={styles.addressContainer}>
        <AddressSelector
          title="HOME"
          address="B/205, Shanti Sagar Balaji Nagar Near Union Bank"
          onPress={() => Navigation.push("/(tabs)/offers")}
        />
      </View>

      <View style={styles.searchRow}>
        <View style={styles.searchContainer}>
          <AppInput
            placeholder={placeholders[placeholderIndex]}
            value={search}
            onChangeText={setSearch}
            leftIcon="search-outline"
          />
        </View>

        <View style={styles.profileButton}>
          <AppIcon name="person-outline" size="lg" color={Colors.shopDark} />
        </View>
      </View>
    </LinearGradient>
  );
};

export default Home;
